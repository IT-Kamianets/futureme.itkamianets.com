import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { FutureMeApiService } from '../../modules/futureme/services/futureme-api.service';
import { FutureMeFlowStateService } from '../../modules/futureme/services/futureme-flow-state.service';

interface ImageModelOption {
	readonly id: string;
	readonly name: string;
	readonly description: string;
	readonly badge: string;
	readonly deprecated?: boolean;
}

@Component({
	imports: [RouterLink],
	templateUrl: './model.component.html',
	styleUrl: './model.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModelComponent {
	private readonly futureMeApi = inject(FutureMeApiService);
	private readonly futureMeFlowState = inject(FutureMeFlowStateService);
	private readonly router = inject(Router);

	protected readonly imageModels: readonly ImageModelOption[] = [
		{
			id: 'gpt-image-1.5',
			name: 'GPT Image 1.5',
			description: 'Найкраща якість, точніше дотримання промпту та деталей обличчя.',
			badge: 'Рекомендовано',
		},
		{
			id: 'gpt-image-1',
			name: 'GPT Image 1',
			description: 'Стабільна GPT Image модель для генерації та редагування зображень.',
			badge: 'Якість',
		},
		{
			id: 'gpt-image-1-mini',
			name: 'GPT Image 1 mini',
			description: 'Більш економний варіант, якщо швидкість і бюджет важливіші за деталізацію.',
			badge: 'Економно',
		},
		{
			id: 'dall-e-3',
			name: 'DALL·E 3',
			description: 'Старіша модель для Image API generation-only сценаріїв.',
			badge: 'Deprecated',
			deprecated: true,
		},
		{
			id: 'dall-e-2',
			name: 'DALL·E 2',
			description: 'Старіша модель для generation, edits та variations у Image API.',
			badge: 'Deprecated',
			deprecated: true,
		},
	] as const;
	protected readonly selectedModel = signal(this.imageModels[0].id);
	protected readonly submitting = signal(false);

	protected selectModel(modelId: string) {
		this.selectedModel.set(modelId);
	}

	protected async generate() {
		if (this.submitting()) {
			return;
		}

		this.futureMeFlowState.setImageModel(this.selectedModel());
		const request = this.futureMeFlowState.createGenerateRequest();

		if (!request) {
			await this.router.navigate(['/request-failed']);
			return;
		}

		this.submitting.set(true);

		try {
			const response = await firstValueFrom(this.futureMeApi.generate(request));

			if (!response.resultId || response.status === 'failed') {
				await this.router.navigate(['/request-failed']);
				return;
			}

			await this.router.navigate(['/result', response.resultId]);
		} catch {
			await this.router.navigate(['/request-failed']);
		} finally {
			this.submitting.set(false);
		}
	}
}
