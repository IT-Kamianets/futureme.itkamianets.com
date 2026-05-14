import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FutureMeFlowStateService } from '../../modules/futureme/services/futureme-flow-state.service';

interface FutureScene {
	readonly id: string;
	readonly title: string;
	readonly description: string;
	readonly icon: string;
}

const CUSTOM_SCENE_LIMIT = 140;

@Component({
	imports: [RouterLink],
	templateUrl: './scene.component.html',
	styleUrl: './scene.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SceneComponent {
	private readonly futureMeFlowState = inject(FutureMeFlowStateService);

	protected readonly customSceneLimit = CUSTOM_SCENE_LIMIT;
	protected readonly scenes: readonly FutureScene[] = [
		{
			id: 'un-tribune',
			title: 'Трибуна ООН',
			description: 'Світова промова від імені України.',
			icon: 'campaign',
		},
		{
			id: 'space-center',
			title: 'Космічний центр',
			description: 'Запуск місій нового покоління.',
			icon: 'rocket_launch',
		},
		{
			id: 'science-lab',
			title: 'Наукова лабораторія',
			description: 'Відкриття, що змінюють країну.',
			icon: 'science',
		},
		{
			id: 'modern-kyiv',
			title: 'Сучасний Київ',
			description: 'Місто сили, ритму й розвитку.',
			icon: 'location_city',
		},
		{
			id: 'global-forum',
			title: 'Міжнародний форум',
			description: 'Діалог лідерів і великих ідей.',
			icon: 'groups',
		},
		{
			id: 'future-city',
			title: 'Місто майбутнього',
			description: 'Архітектура нового життя.',
			icon: 'apartment',
		},
		{
			id: 'future-operating-room',
			title: 'Операційна майбутнього',
			description: 'Технології, що рятують життя.',
			icon: 'health_and_safety',
		},
		{
			id: 'robotics-center',
			title: 'Центр робототехніки',
			description: 'Інженерія точності та руху.',
			icon: 'precision_manufacturing',
		},
		{
			id: 'ukraine-energy-station',
			title: 'Енергетична станція України',
			description: 'Чиста потужність нового часу.',
			icon: 'electric_bolt',
		},
		{
			id: 'architecture-studio',
			title: 'Архітектурна студія',
			description: 'Простори, що формують завтра.',
			icon: 'architecture',
		},
		{
			id: 'award-hall',
			title: 'Зала нагородження',
			description: 'Мить визнання й високої мети.',
			icon: 'workspace_premium',
		},
		{
			id: 'leader-office',
			title: 'Кабінет лідера',
			description: 'Рішення, що ведуть уперед.',
			icon: 'account_balance',
		},
	];

	protected readonly selectedSceneId = signal<string | null>(null);
	protected readonly customSceneSelected = signal(false);
	protected readonly customSceneText = signal('');
	protected readonly trimmedCustomScene = computed(() => this.customSceneText().trim());
	protected readonly canContinue = computed(
		() =>
			this.selectedSceneId() !== null ||
			(this.customSceneSelected() && this.trimmedCustomScene().length > 0),
	);

	protected selectScene(sceneId: string) {
		this.selectedSceneId.set(sceneId);
		this.customSceneSelected.set(false);
		this.customSceneText.set('');
		this.futureMeFlowState.setScene(sceneId);
	}

	protected selectCustomScene() {
		this.selectedSceneId.set(null);
		this.customSceneSelected.set(true);
		this.futureMeFlowState.setScene(this.trimmedCustomScene());
	}

	protected updateCustomScene(event: Event) {
		const input = event.target as HTMLInputElement;
		this.customSceneText.set(input.value.slice(0, CUSTOM_SCENE_LIMIT));
		this.futureMeFlowState.setScene(this.trimmedCustomScene());
	}
}
