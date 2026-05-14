import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface PrivacyCard {
	title: string;
	text: string;
}

@Component({
	imports: [RouterLink],
	templateUrl: './privacy.component.html',
	styleUrl: './privacy.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyComponent {
	protected readonly cards: readonly PrivacyCard[] = [
		{
			title: 'Для чого потрібне фото',
			text: 'Фото потрібне, щоб створити персональний результат у вибраній ролі, сцені та стилі.',
		},
		{
			title: 'Що зберігається',
			text: 'У першій версії результат може зберігатися лише тимчасово для показу, завантаження або поширення.',
		},
		{
			title: 'Що не робимо',
			text: 'Ми не публікуємо фото або результат без згоди користувача.',
		},
		{
			title: 'Видалення',
			text: 'Фото та результат можна видаляти автоматично після завершення сесії або за правилами проєкту.',
		},
	];
}
