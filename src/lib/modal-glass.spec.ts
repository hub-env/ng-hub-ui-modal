import { TestBed } from '@angular/core/testing';
import { compile } from 'sass';

import { HubModalWindow } from './modal-window';

/**
 * Under the ds glass layer the dialog takes the layer's values by carrying `hub-glass-surface`.
 * jsdom resolves no custom properties, so the class is read off the element and the rules off the
 * compiled stylesheet.
 */
describe('modal glass layer', () => {
	const sheet = compile('projects/modal/src/lib/modal.scss').css;

	function rule(selector: string): string {
		const start = sheet.indexOf(`${selector} {`);
		expect(start, `rule ${selector}`).toBeGreaterThan(-1);
		return sheet.slice(start, sheet.indexOf('}', start));
	}

	it('marks the dialog content as a glass surface', () => {
		const fixture = TestBed.createComponent(HubModalWindow);
		fixture.detectChanges();

		expect(fixture.nativeElement.querySelector('.hub-modal__content').classList).toContain('hub-glass-surface');
	});

	it('tints the content, blurs what is behind it and draws the rim', () => {
		const body = rule('.hub-modal__content');

		expect(body).toContain('var(--hub-sys-glass-opacity, 100%)');
		expect(body).toContain('backdrop-filter: var(--hub-sys-glass-filter, none)');
		expect(body).toContain('var(--hub-sys-glass-rim, 0 0 rgba(0, 0, 0, 0))');
	});

	it('lets the footer use the inner opacity, opaque without the layer', () => {
		expect(rule('.hub-modal__footer')).toContain('var(--hub-sys-glass-inner-opacity, 100%)');
	});
});
