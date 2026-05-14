import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FutureMeFlowStateService } from '../../modules/futureme/services/futureme-flow-state.service';

interface FutureRole {
	readonly id: string;
	readonly title: string;
	readonly description: string;
	readonly icon: string;
}

const CUSTOM_ROLE_LIMIT = 140;

@Component({
	imports: [RouterLink],
	templateUrl: './role.component.html',
	styleUrl: './role.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoleComponent {
	private readonly futureMeFlowState = inject(FutureMeFlowStateService);

	protected readonly customRoleLimit = CUSTOM_ROLE_LIMIT;
	protected readonly roles: readonly FutureRole[] = [
		{
			id: 'president',
			title: 'Президент України',
			description: 'Лідер рішень і відповідальності.',
			icon: 'account_balance',
		},
		{
			id: 'scientist',
			title: 'Видатний науковець',
			description: 'Відкриває нове для країни.',
			icon: 'science',
		},
		{
			id: 'space-designer',
			title: 'Конструктор космічних технологій',
			description: 'Створює українські орбіти.',
			icon: 'rocket_launch',
		},
		{
			id: 'hero',
			title: 'Герой України',
			description: 'Символ сили та відваги.',
			icon: 'military_tech',
		},
		{
			id: 'diplomat',
			title: 'Дипломат світового рівня',
			description: 'Говорить від імені України.',
			icon: 'public',
		},
		{
			id: 'founder',
			title: 'Засновник української міжнародної компанії',
			description: 'Будує бренд глобального масштабу.',
			icon: 'business_center',
		},
		{
			id: 'architect',
			title: 'Архітектор нових міст',
			description: 'Проєктує простори майбутнього.',
			icon: 'location_city',
		},
		{
			id: 'doctor',
			title: 'Відомий лікар',
			description: 'Повертає людям життя й надію.',
			icon: 'health_and_safety',
		},
		{
			id: 'developer',
			title: 'IT-розробник світового рівня',
			description: 'Створює технології з України.',
			icon: 'code',
		},
		{
			id: 'laureate',
			title: 'Лауреат міжнародної премії',
			description: 'Отримує визнання за прорив.',
			icon: 'workspace_premium',
		},
		{
			id: 'energy-creator',
			title: 'Творець нової енергетики України',
			description: 'Запускає чисту силу майбутнього.',
			icon: 'electric_bolt',
		},
	];

	protected readonly selectedRoleId = signal<string | null>(null);
	protected readonly customRoleSelected = signal(false);
	protected readonly customRoleText = signal('');
	protected readonly trimmedCustomRole = computed(() => this.customRoleText().trim());
	protected readonly canContinue = computed(
		() => this.selectedRoleId() !== null || (this.customRoleSelected() && this.trimmedCustomRole().length > 0),
	);

	protected selectRole(roleId: string) {
		this.selectedRoleId.set(roleId);
		this.customRoleSelected.set(false);
		this.customRoleText.set('');
		this.futureMeFlowState.setRole(roleId);
	}

	protected selectCustomRole() {
		this.selectedRoleId.set(null);
		this.customRoleSelected.set(true);
		this.futureMeFlowState.setRole(this.trimmedCustomRole());
	}

	protected updateCustomRole(event: Event) {
		const input = event.target as HTMLInputElement;
		this.customRoleText.set(input.value.slice(0, CUSTOM_ROLE_LIMIT));
		this.futureMeFlowState.setRole(this.trimmedCustomRole());
	}
}
