import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface StartStep {
	icon: string;
	label: string;
}

@Component({
	imports: [RouterLink],
	templateUrl: './start.component.html',
	styleUrl: './start.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StartComponent {
	protected readonly steps: readonly StartStep[] = [
		{ icon: 'photo_camera', label: 'Фото' },
		{ icon: 'person', label: 'Роль' },
		{ icon: 'landscape', label: 'Сцена' },
		{ icon: 'psychology', label: 'Модель' },
		{ icon: 'auto_awesome', label: 'Результат' },
	];
}
