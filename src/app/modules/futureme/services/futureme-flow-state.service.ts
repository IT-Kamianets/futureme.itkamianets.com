import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { FutureMeGenerateRequest } from '../interfaces/futureme-api.interface';

interface FutureMeStoredFlowState {
	photo?: string;
	role?: string;
	scene?: string;
	style?: string;
}

@Injectable({
	providedIn: 'root',
})
export class FutureMeFlowStateService {
	private readonly doc = inject(DOCUMENT);
	private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
	private readonly storageKey = 'future-me-flow-state';
	private readonly storedState = this.readStoredState();

	private readonly photo = signal<string | null>(this.storedState.photo ?? null);
	private readonly role = signal(this.storedState.role ?? '');
	private readonly scene = signal(this.storedState.scene ?? '');
	private readonly style = signal(this.storedState.style ?? '');

	setPhoto(photo: string | null) {
		this.photo.set(photo);
		this.persist();
	}

	setRole(role: string) {
		this.role.set(role.trim());
		this.persist();
	}

	setScene(scene: string) {
		this.scene.set(scene.trim());
		this.persist();
	}

	setStyle(style: string) {
		this.style.set(style.trim());
		this.persist();
	}

	createGenerateRequest(customIdea?: string): FutureMeGenerateRequest | null {
		const photo = this.photo();
		const role = this.role();
		const scene = this.scene();
		const style = this.style();

		if (!photo || !role || !scene || !style) {
			return null;
		}

		return {
			photo,
			role,
			scene,
			style,
			...(customIdea !== undefined ? { customIdea } : {}),
		};
	}

	private persist() {
		if (!this.isBrowser) {
			return;
		}

		const state: FutureMeStoredFlowState = {
			...(this.photo() ? { photo: this.photo()! } : {}),
			...(this.role() ? { role: this.role() } : {}),
			...(this.scene() ? { scene: this.scene() } : {}),
			...(this.style() ? { style: this.style() } : {}),
		};

		this.doc.defaultView?.sessionStorage.setItem(this.storageKey, JSON.stringify(state));
	}

	private readStoredState(): FutureMeStoredFlowState {
		if (!this.isBrowser) {
			return {};
		}

		const rawState = this.doc.defaultView?.sessionStorage.getItem(this.storageKey);

		if (!rawState) {
			return {};
		}

		try {
			const state = JSON.parse(rawState) as Partial<FutureMeStoredFlowState>;

			return {
				...(typeof state.photo === 'string' ? { photo: state.photo } : {}),
				...(typeof state.role === 'string' ? { role: state.role } : {}),
				...(typeof state.scene === 'string' ? { scene: state.scene } : {}),
				...(typeof state.style === 'string' ? { style: state.style } : {}),
			};
		} catch {
			return {};
		}
	}
}
