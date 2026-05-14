import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
	imports: [RouterLink],
	templateUrl: './landing.component.html',
	styleUrl: './landing.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingComponent {
	protected readonly rolePreview = [
		'Президент',
		'Науковець',
		'IT',
		'Лікар',
		'Дипломат',
		'Архітектор',
		'Енергетик',
		'Герой України',
	] as const;
	protected readonly introOpen = signal(false);

	protected openIntro() {
		this.introOpen.set(true);
	}

	protected closeIntro() {
		this.introOpen.set(false);
	}
}
