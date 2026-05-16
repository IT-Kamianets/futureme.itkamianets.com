import { isPlatformBrowser } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	DestroyRef,
	PLATFORM_ID,
	computed,
	inject,
	signal,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { FutureMeResultResponse } from '../../modules/futureme/interfaces/futureme-api.interface';
import { FutureMeApiService } from '../../modules/futureme/services/futureme-api.service';
import { FutureMeFlowStateService } from '../../modules/futureme/services/futureme-flow-state.service';

type ResultStatus = 'loading' | 'success' | 'error';

interface ResultSummaryItem {
	readonly label: string;
	readonly value: string;
}

interface ResultViewModel {
	readonly status: ResultStatus;
	readonly roleTitle: string;
	readonly summary: readonly ResultSummaryItem[];
	readonly imageSrc?: string;
	readonly imageAlt?: string;
}

const PREVIEW_IMAGE = '/assets/result/future-me-preview.png';
const RESULT_POLL_INTERVAL_MS = 3000;
const ROLE_LABELS: Record<string, string> = {
	president: 'Президент України',
	scientist: 'Видатний науковець',
	'space-designer': 'Конструктор космічних технологій',
	hero: 'Герой України',
	diplomat: 'Дипломат світового рівня',
	founder: 'Засновник української міжнародної компанії',
	architect: 'Архітектор нових міст',
	doctor: 'Відомий лікар',
	developer: 'IT-розробник світового рівня',
	laureate: 'Лауреат міжнародної премії',
	'energy-creator': 'Творець нової енергетики України',
};
const SCENE_LABELS: Record<string, string> = {
	'un-tribune': 'Трибуна ООН',
	'space-center': 'Космічний центр',
	'science-lab': 'Наукова лабораторія',
	'modern-kyiv': 'Сучасний Київ',
	'global-forum': 'Міжнародний форум',
	'future-city': 'Місто майбутнього',
	'future-operating-room': 'Операційна майбутнього',
	'robotics-center': 'Центр робототехніки',
	'ukraine-energy-station': 'Енергетична станція України',
	'architecture-studio': 'Архітектурна студія',
	'award-hall': 'Зала нагородження',
	'leader-office': 'Кабінет лідера',
};
const STYLE_LABELS: Record<string, string> = {
	heroic: 'Героїчний',
	futuristic: 'Футуристичний',
	official: 'Офіційний',
	inspired: 'Натхненний',
	cinematic: 'Кінематографічний',
	warm: 'Теплий',
	premium: 'Преміальний',
	scientific: 'Науковий',
	technological: 'Технологічний',
	patriotic: 'Патріотичний',
};

@Component({
	imports: [RouterLink],
	templateUrl: './result.component.html',
	styleUrl: './result.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultComponent {
	private readonly route = inject(ActivatedRoute);
	private readonly platformId = inject(PLATFORM_ID);
	private readonly destroyRef = inject(DestroyRef);
	private readonly futureMeApi = inject(FutureMeApiService);
	private readonly futureMeFlowState = inject(FutureMeFlowStateService);
	private destroyed = false;

	protected readonly shareFeedback = signal('');
	protected readonly resultId = signal(this.route.snapshot.paramMap.get('id') ?? 'new');
	protected readonly apiResult = signal<FutureMeResultResponse | null>(null);
	protected readonly result = computed<ResultViewModel>(() =>
		this.createResult(this.resultId(), this.apiResult()),
	);

	constructor() {
		this.destroyRef.onDestroy(() => {
			this.destroyed = true;
		});

		if (isPlatformBrowser(this.platformId) && this.shouldPollResult(this.resultId())) {
			void this.pollResult(this.resultId());
		}
	}

	protected async shareResult() {
		if (!isPlatformBrowser(this.platformId)) {
			return;
		}

		const shareData = {
			title: 'Future ME',
			text: 'Поглянь на мій образ у майбутньому України.',
			url: window.location.href,
		};

		try {
			if (navigator.share) {
				await navigator.share(shareData);
				this.shareFeedback.set('Посилання готове до поширення.');
				return;
			}

			if (navigator.clipboard) {
				await navigator.clipboard.writeText(shareData.url);
				this.shareFeedback.set('Посилання скопійовано.');
				return;
			}

			this.shareFeedback.set('Скопіюй адресу сторінки з браузера.');
		} catch {
			this.shareFeedback.set('Поширення скасовано.');
		}
	}

	private async pollResult(id: string) {
		while (!this.destroyed) {
			try {
				const response = await firstValueFrom(this.futureMeApi.result(id));

				this.apiResult.set(response);

				if (response.status === 'done' || response.status === 'failed') {
					return;
				}
			} catch {
				this.apiResult.set({
					id,
					status: 'failed',
				});
				return;
			}

			await this.waitForNextPoll();
		}
	}

	private waitForNextPoll() {
		return new Promise<void>((resolve) => {
			window.setTimeout(resolve, RESULT_POLL_INTERVAL_MS);
		});
	}

	private shouldPollResult(id: string) {
		return id !== 'ready' && id !== 'demo' && id !== 'error';
	}

	private createResult(id: string, apiResult: FutureMeResultResponse | null): ResultViewModel {
		const details = this.createDetails(apiResult);
		const summary = this.createSummary(details);

		if (id === 'error') {
			return {
				status: 'error',
				roleTitle: details.role,
				summary,
			};
		}

		if (apiResult?.status === 'failed') {
			return {
				status: 'error',
				roleTitle: details.role,
				summary,
			};
		}

		if (apiResult?.status === 'done' && apiResult.imageUrl) {
			return {
				status: 'success',
				roleTitle: details.role,
				summary,
				imageSrc: apiResult.imageUrl,
				imageAlt: `Згенерований майбутній образ: ${details.role}.`,
			};
		}

		if (id === 'ready' || id === 'demo') {
			const demoDetails = {
				role: 'Архітекторка відбудови',
				scene: 'Місто майбутнього',
				style: 'Натхненний',
				customIdea: 'Створюю простори, де хочеться жити.',
				imageModel: 'gpt-image-1.5',
			};

			return {
				status: 'success',
				roleTitle: demoDetails.role,
				summary: this.createSummary(demoDetails),
				imageSrc: PREVIEW_IMAGE,
				imageAlt: 'Згенерований майбутній образ учасниці Future ME.',
			};
		}

		return {
			status: 'loading',
			roleTitle: details.role,
			summary,
		};
	}

	private createDetails(apiResult: FutureMeResultResponse | null) {
		const saved = this.futureMeFlowState.getSnapshot();
		const role = this.cleanValue(apiResult?.role) || saved.role;
		const scene = this.cleanValue(apiResult?.scene) || saved.scene;
		const style = this.cleanValue(apiResult?.style) || saved.style;

		return {
			role: this.toDisplayLabel(role, ROLE_LABELS) || 'Не вказано',
			scene: this.toDisplayLabel(scene, SCENE_LABELS) || 'Не вказано',
			style: this.toDisplayLabel(style, STYLE_LABELS) || 'Не вказано',
			customIdea: this.cleanValue(apiResult?.customIdea) || saved.customIdea || 'Не додано',
			imageModel: this.cleanValue(apiResult?.imageModel) || saved.imageModel || 'Не вказано',
		};
	}

	private createSummary(details: {
		readonly role: string;
		readonly scene: string;
		readonly style: string;
		readonly customIdea: string;
		readonly imageModel: string;
	}): readonly ResultSummaryItem[] {
		return [
			{ label: 'Роль', value: details.role },
			{ label: 'Сцена', value: details.scene },
			{ label: 'Стиль', value: details.style },
			{ label: 'Ідея', value: details.customIdea },
			{ label: 'Модель', value: details.imageModel },
		];
	}

	private cleanValue(value: string | undefined) {
		return typeof value === 'string' ? value.trim() : '';
	}

	private toDisplayLabel(value: string, labels: Record<string, string>) {
		const normalized = value.trim();

		return labels[normalized] ?? normalized;
	}
}
