import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FutureMeFlowStateService } from '../../modules/futureme/services/futureme-flow-state.service';

const SUPPORTED_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;

@Component({
	imports: [RouterLink],
	templateUrl: './photo.component.html',
	styleUrl: './photo.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhotoComponent {
	private readonly futureMeFlowState = inject(FutureMeFlowStateService);

	protected readonly selectedPhoto = signal<string | null>(null);
	protected readonly photoName = signal('');
	protected readonly feedback = signal('Фото потрібне, щоб продовжити.');

	protected onFileSelected(event: Event) {
		const input = event.target as HTMLInputElement;
		const [file] = input.files ?? [];

		if (!file) {
			return;
		}

		this.loadPhoto(file);
		input.value = '';
	}

	protected onDrop(event: DragEvent) {
		event.preventDefault();
		const [file] = event.dataTransfer?.files ?? [];

		if (!file) {
			return;
		}

		this.loadPhoto(file);
	}

	protected allowDrop(event: DragEvent) {
		event.preventDefault();
	}

	private loadPhoto(file: File) {
		if (!SUPPORTED_PHOTO_TYPES.includes(file.type as (typeof SUPPORTED_PHOTO_TYPES)[number])) {
			this.selectedPhoto.set(null);
			this.futureMeFlowState.setPhoto(null);
			this.photoName.set('');
			this.feedback.set('Підтримуються лише JPG, PNG або WEBP.');
			return;
		}

		const reader = new FileReader();

		reader.addEventListener('load', () => {
			if (typeof reader.result !== 'string') {
				this.feedback.set('Не вдалося прочитати фото. Спробуй ще раз.');
				return;
			}

			this.selectedPhoto.set(reader.result);
			this.futureMeFlowState.setPhoto(reader.result);
			this.photoName.set(file.name);
			this.feedback.set('Фото готове. Можна продовжувати.');
		});

		reader.addEventListener('error', () => {
			this.selectedPhoto.set(null);
			this.futureMeFlowState.setPhoto(null);
			this.photoName.set('');
			this.feedback.set('Не вдалося прочитати фото. Спробуй ще раз.');
		});

		reader.readAsDataURL(file);
	}
}
