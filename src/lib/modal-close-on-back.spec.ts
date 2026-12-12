import { TestBed } from '@angular/core/testing';

import { HubModal } from './modal';
import { HubModalOptions } from './modal-config';
import { ModalDismissReasons } from './modal-dismiss-reasons';

/**
 * On a phone, Back is how a reader closes whatever is on top. Without its own history entry a
 * dialog let Back leave the page under it, and the reader lost the screen they meant to keep.
 *
 * Back is simulated with a bare `popstate`: the browser has already moved to the previous entry
 * when it fires, so the listener only sees the event, which is what these tests hand it.
 */
describe('closing on Back', () => {
	let pushState: ReturnType<typeof vi.spyOn>;
	let back: ReturnType<typeof vi.spyOn>;

	beforeEach(() => {
		pushState = vi.spyOn(window.history, 'pushState');
		back = vi.spyOn(window.history, 'back').mockImplementation(() => undefined);
	});

	afterEach(() => {
		document.querySelectorAll('hub-modal-window, hub-modal-backdrop').forEach((el) => el.remove());
		vi.restoreAllMocks();
	});

	const open = (options: HubModalOptions = {}) => TestBed.inject(HubModal).open('Content', { animation: false, ...options });
	const pressBack = () => window.dispatchEvent(new PopStateEvent('popstate'));
	const outcome = (promise: Promise<unknown>) => promise.then(() => 'closed').catch((reason) => reason);

	it('gives the dialog a history entry and dismisses it on Back as Escape would', async () => {
		const ref = open();
		expect(pushState).toHaveBeenCalledTimes(1);

		pressBack();

		await expect(outcome(ref.result)).resolves.toBe(ModalDismissReasons.ESC);
	});

	it('removes its entry when it closes some other way, and does not read that pop as Back', async () => {
		const first = open();
		const second = open();

		second.close();
		await outcome(second.result);
		expect(back).toHaveBeenCalledTimes(1);

		// The pop caused by that history.back() must not close the dialog still open.
		pressBack();
		await Promise.resolve();
		expect(TestBed.inject(HubModal).hasOpenModals()).toBe(true);

		pressBack();
		await expect(outcome(first.result)).resolves.toBe(ModalDismissReasons.ESC);
	});

	it('keeps the dialog and a valid entry when beforeDismiss says stay', async () => {
		const ref = open({ beforeDismiss: () => false });
		pushState.mockClear();

		pressBack();
		await Promise.resolve();

		expect(TestBed.inject(HubModal).hasOpenModals()).toBe(true);
		expect(pushState).toHaveBeenCalledTimes(1);
		ref.close();
	});

	it('leaves the history alone when closeOnBack is off', () => {
		open({ closeOnBack: false });

		expect(pushState).not.toHaveBeenCalled();
	});

	it('does not go back when the router already moved past the dialog entry', async () => {
		const ref = open();

		// A canDeactivate "leave" answer: the router pushes the next page, then the dialog closes.
		window.history.pushState({ navigationId: 2 }, '');
		ref.close();
		await outcome(ref.result);

		expect(back).not.toHaveBeenCalled();
	});
});
