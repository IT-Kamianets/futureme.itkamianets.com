import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { FutureMeApiService } from '../../modules/futureme/services/futureme-api.service';
import { FutureMeFlowStateService } from '../../modules/futureme/services/futureme-flow-state.service';

const CUSTOM_IDEA_LIMIT = 200;

@Component({
	imports: [RouterLink],
	templateUrl: './custom.component.html',
	styleUrl: './custom.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomComponent {
	private readonly futureMeApi = inject(FutureMeApiService);
	private readonly futureMeFlowState = inject(FutureMeFlowStateService);
	private readonly router = inject(Router);

	protected readonly customIdeaLimit = CUSTOM_IDEA_LIMIT;
	protected readonly customIdea = signal('');
	protected readonly submitting = signal(false);
	protected readonly ideaExamples: readonly string[] = [
		'Відбудовую українські міста',
		'Створюю медичний винахід',
		'Представляю Україну у світі',
		'Розробляю технології для освіти',
		'Захищаю майбутнє країни',
		'Будую міжнародну компанію',
	];

	protected updateCustomIdea(event: Event) {
		const textarea = event.target as HTMLTextAreaElement;
		this.customIdea.set(textarea.value.slice(0, CUSTOM_IDEA_LIMIT));
	}

	protected useIdeaExample(idea: string) {
		this.customIdea.set(idea.slice(0, CUSTOM_IDEA_LIMIT));
	}

	protected async generate(includeCustomIdea: boolean) {
		if (this.submitting()) {
			return;
		}

		const customIdea = includeCustomIdea ? this.customIdea().trim() : undefined;
		const request = this.futureMeFlowState.createGenerateRequest(customIdea || undefined);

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
