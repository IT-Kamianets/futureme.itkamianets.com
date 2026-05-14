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
		const summary: readonly ResultSummaryItem[] = [
			{ label: 'Роль', value: 'Архітекторка відбудови' },
			{ label: 'Сцена', value: 'Місто майбутнього' },
			{ label: 'Стиль', value: 'Натхненний' },
			{ label: 'Ідея', value: 'Створюю простори, де хочеться жити.' },
		];

		if (id === 'error') {
			return {
				status: 'error',
				roleTitle: 'Архітекторка відбудови',
				summary,
			};
		}

		if (apiResult?.status === 'failed') {
			return {
				status: 'error',
				roleTitle: 'ÐÑ€Ñ…Ñ–Ñ‚ÐµÐºÑ‚Ð¾Ñ€ÐºÐ° Ð²Ñ–Ð´Ð±ÑƒÐ´Ð¾Ð²Ð¸',
				summary,
			};
		}

		if (apiResult?.status === 'done' && apiResult.imageUrl) {
			return {
				status: 'success',
				roleTitle: 'ÐÑ€Ñ…Ñ–Ñ‚ÐµÐºÑ‚Ð¾Ñ€ÐºÐ° Ð²Ñ–Ð´Ð±ÑƒÐ´Ð¾Ð²Ð¸',
				summary,
				imageSrc: apiResult.imageUrl,
				imageAlt: 'Ð—Ð³ÐµÐ½ÐµÑ€Ð¾Ð²Ð°Ð½Ð¸Ð¹ Ð¼Ð°Ð¹Ð±ÑƒÑ‚Ð½Ñ–Ð¹ Ð¾Ð±Ñ€Ð°Ð· ÑƒÑ‡Ð°ÑÐ½Ð¸Ñ†Ñ– Future ME.',
			};
		}

		if (id === 'ready' || id === 'demo') {
			return {
				status: 'success',
				roleTitle: 'Архітекторка відбудови',
				summary,
				imageSrc: PREVIEW_IMAGE,
				imageAlt: 'Згенерований майбутній образ учасниці Future ME.',
			};
		}

		return {
			status: 'loading',
			roleTitle: 'Архітекторка відбудови',
			summary,
		};
	}
}
