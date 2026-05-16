import {
	ApplicationConfig,
	provideBrowserGlobalErrorListeners,
	provideZonelessChangeDetection,
} from '@angular/core';

import { provideRouter } from '@angular/router';
import { provideNgxCore } from '@wawjs/ngx-core';
import { provideNgxHttp } from '@wawjs/ngx-http';
import { provideTranslate } from '@wawjs/ngx-translate';
import { environment } from '../environments/environment';
import { routes } from './app.routes';
import { COMPANY_FALLBACK } from './feature/company/company.const';
import { LANGUAGES } from './feature/language/language.const';

const availableLanguages = LANGUAGES.map((language) => ({
	code: language.code,
	name: language.label,
	nativeName: language.label,
}));

export const appConfig: ApplicationConfig = {
	providers: [
		provideBrowserGlobalErrorListeners(),
		provideZonelessChangeDetection(),
		provideNgxCore({
			meta: {
				applyFromRoutes: true,
				useTitleSuffix: true,
				defaults: {
					title: COMPANY_FALLBACK.title,
					titleSuffix: ` | ${COMPANY_FALLBACK.name}`,
					description: COMPANY_FALLBACK.description,
					image: COMPANY_FALLBACK.image,
					robots: 'index, follow',
				},
			},
		}),
		provideNgxHttp({
			http: {
				url: environment.apiUrl,
			},
		}),
		provideRouter(routes),
		provideTranslate({
			defaultLanguage: environment.defaultLanguage,
			languages: availableLanguages,
			folder: '/i18n/',
		}),
	],
};
