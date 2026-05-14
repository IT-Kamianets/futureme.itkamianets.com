import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FutureMeFlowStateService } from '../../modules/futureme/services/futureme-flow-state.service';

interface FutureStyle {
	readonly id: string;
	readonly title: string;
	readonly description: string;
	readonly icon: string;
}

const CUSTOM_STYLE_LIMIT = 140;

@Component({
	imports: [RouterLink],
	templateUrl: './style.component.html',
	styleUrl: './style.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StyleComponent {
	private readonly futureMeFlowState = inject(FutureMeFlowStateService);

	protected readonly customStyleLimit = CUSTOM_STYLE_LIMIT;
	protected readonly styles: readonly FutureStyle[] = [
		{
			id: 'heroic',
			title: 'Героїчний',
			description: 'Сила, рішучість і момент перемоги.',
			icon: 'military_tech',
		},
		{
			id: 'futuristic',
			title: 'Футуристичний',
			description: 'Світло, неон і образ нового часу.',
			icon: 'auto_awesome',
		},
		{
			id: 'official',
			title: 'Офіційний',
			description: 'Стриманий статус і впевнена подача.',
			icon: 'account_balance',
		},
		{
			id: 'inspired',
			title: 'Натхненний',
			description: 'Піднесений настрій і ясний погляд.',
			icon: 'wb_sunny',
		},
		{
			id: 'cinematic',
			title: 'Кінематографічний',
			description: 'Драма кадру, глибина й масштаб.',
			icon: 'movie',
		},
		{
			id: 'warm',
			title: 'Теплий',
			description: 'М’яке світло й людяна атмосфера.',
			icon: 'local_fire_department',
		},
		{
			id: 'premium',
			title: 'Преміальний',
			description: 'Вишуканість, блиск і чисті акценти.',
			icon: 'workspace_premium',
		},
		{
			id: 'scientific',
			title: 'Науковий',
			description: 'Точність, інтелект і дослідницький тон.',
			icon: 'science',
		},
		{
			id: 'technological',
			title: 'Технологічний',
			description: 'Інтерфейси, системність і рух уперед.',
			icon: 'memory',
		},
		{
			id: 'patriotic',
			title: 'Патріотичний',
			description: 'Український характер і гідна сила.',
			icon: 'flag',
		},
	];

	protected readonly selectedStyleId = signal<string | null>(null);
	protected readonly customStyleSelected = signal(false);
	protected readonly customStyleText = signal('');
	protected readonly trimmedCustomStyle = computed(() => this.customStyleText().trim());
	protected readonly canContinue = computed(
		() =>
			this.selectedStyleId() !== null ||
			(this.customStyleSelected() && this.trimmedCustomStyle().length > 0),
	);

	protected selectStyle(styleId: string) {
		this.selectedStyleId.set(styleId);
		this.customStyleSelected.set(false);
		this.customStyleText.set('');
		this.futureMeFlowState.setStyle(styleId);
	}

	protected selectCustomStyle() {
		this.selectedStyleId.set(null);
		this.customStyleSelected.set(true);
		this.futureMeFlowState.setStyle(this.trimmedCustomStyle());
	}

	protected updateCustomStyle(event: Event) {
		const input = event.target as HTMLInputElement;
		this.customStyleText.set(input.value.slice(0, CUSTOM_STYLE_LIMIT));
		this.futureMeFlowState.setStyle(this.trimmedCustomStyle());
	}
}
