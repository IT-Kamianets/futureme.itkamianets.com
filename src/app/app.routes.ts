import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		data: {
			meta: {
				titleSuffix: '',
			},
		},
		loadComponent: () =>
			import('./pages/landing/landing.component').then((m) => m.LandingComponent),
	},
	{
		path: 'start',
		data: {
			meta: {
				title: 'Початок досвіду Future ME',
				description:
					'Підготуйся до Future ME: обери наступний крок, додай фото та побач свій образ у майбутньому України.',
				titleSuffix: '',
			},
		},
		loadComponent: () =>
			import('./pages/start/start.component').then((m) => m.StartComponent),
	},
	{
		path: 'photo',
		data: {
			meta: {
				title: 'Додай своє фото | Future ME',
				description:
					'Обери фото з пристрою перед наступним кроком Future ME та побач себе в майбутньому України.',
				titleSuffix: '',
			},
		},
		loadComponent: () =>
			import('./pages/photo/photo.component').then((m) => m.PhotoComponent),
	},
	{
		path: 'privacy',
		data: {
			meta: {
				title: 'Приватність і фото | Future ME',
				description:
					'Коротко про те, як Future ME використовує фото, тимчасово показує результат і не публікує матеріали без згоди користувача.',
				titleSuffix: '',
			},
		},
		loadComponent: () =>
			import('./pages/privacy/privacy.component').then((m) => m.PrivacyComponent),
	},
	{
		path: 'role',
		data: {
			meta: {
				title: 'Обери майбутню роль | Future ME',
				description:
					'Обери роль, у якій хочеш побачити себе в майбутньому України, перед наступним кроком Future ME.',
				titleSuffix: '',
			},
		},
		loadComponent: () =>
			import('./pages/role/role.component').then((m) => m.RoleComponent),
	},
	{
		path: 'scene',
		data: {
			meta: {
				title: 'Обери сцену майбутнього | Future ME',
				description:
					'Обери місце або фон, де хочеш побачити себе в майбутньому, перед наступним кроком Future ME.',
				titleSuffix: '',
			},
		},
		loadComponent: () =>
			import('./pages/scene/scene.component').then((m) => m.SceneComponent),
	},
	{
		path: 'style',
		data: {
			meta: {
				title: 'Обери стиль майбутнього образу | Future ME',
				description:
					'Обери настрій і візуальний стиль майбутнього результату перед наступним кроком Future ME.',
				titleSuffix: '',
			},
		},
		loadComponent: () =>
			import('./pages/style/style.component').then((m) => m.StyleComponent),
	},
	{
		path: 'custom',
		data: {
			meta: {
				title: 'Додай власну ідею | Future ME',
				description:
					'За бажанням коротко опиши свою ідею для майбутнього результату Future ME або одразу переходь далі.',
				titleSuffix: '',
			},
		},
		loadComponent: () =>
			import('./pages/custom/custom.component').then((m) => m.CustomComponent),
	},
	{
		path: 'model',
		data: {
			meta: {
				title: 'Обери модель зображення | Future ME',
				description:
					'Обери OpenAI image model для створення майбутнього результату Future ME перед генерацією.',
				titleSuffix: '',
			},
		},
		loadComponent: () =>
			import('./pages/model/model.component').then((m) => m.ModelComponent),
	},
	{
		path: 'request-failed',
		data: {
			meta: {
				title: 'Не вдалося виконати запит | Future ME',
				description:
					'Ми не змогли створити результат Future ME зараз. Спробуй ще раз трохи пізніше.',
				titleSuffix: '',
			},
		},
		loadComponent: () =>
			import('./pages/request-failed/request-failed.component').then(
				(m) => m.RequestFailedComponent,
			),
	},
	{
		path: 'result/:id',
		data: {
			meta: {
				title: 'Твій образ майбутнього | Future ME',
				description:
					'Переглянь створений Future ME образ майбутнього України, завантаж результат або спробуй ще раз.',
				titleSuffix: '',
			},
		},
		loadComponent: () =>
			import('./pages/result/result.component').then((m) => m.ResultComponent),
	},
	{
		path: '**',
		redirectTo: '',
	},
];
