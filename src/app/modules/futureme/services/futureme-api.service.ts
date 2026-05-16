import { inject, Injectable } from '@angular/core';
import { HttpService } from '@wawjs/ngx-http';
import { Observable } from 'rxjs';
import {
	FutureMeGenerateRequest,
	FutureMeGenerateResponse,
	FutureMeResultResponse,
} from '../interfaces/futureme-api.interface';

@Injectable({
	providedIn: 'root',
})
export class FutureMeApiService {
	private readonly _http = inject(HttpService);

	generate(data: FutureMeGenerateRequest): Observable<FutureMeGenerateResponse> {
		return this._http.post(
			'/api/futureme/generate',
			{
				photo: data.photo,
				role: data.role,
				scene: data.scene,
				style: data.style,
				...(data.customIdea ? { customIdea: data.customIdea } : {}),
				...(data.imageModel ? { imageModel: data.imageModel } : {}),
			},
		) as Observable<FutureMeGenerateResponse>;
	}

	result(id: string): Observable<FutureMeResultResponse> {
		return this._http.get(
			`/api/futureme/result/${encodeURIComponent(id)}`,
		) as Observable<FutureMeResultResponse>;
	}
}
