import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FutureMeFlowStateService } from '../../modules/futureme/services/futureme-flow-state.service';

const CUSTOM_IDEA_LIMIT = 200;

@Component({
	imports: [RouterLink],
	templateUrl: './custom.component.html',
	styleUrl: './custom.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomComponent {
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
		this.futureMeFlowState.setCustomIdea(customIdea || '');
		this.submitting.set(true);

		try {
			await this.router.navigate(['/model']);
		} finally {
			this.submitting.set(false);
		}
	}
}
