export type FutureMeResultStatus = 'processing' | 'done' | 'failed';

export interface FutureMeGenerateRequest {
	photo: string;
	role: string;
	scene: string;
	style: string;
	customIdea?: string;
	imageModel?: string;
}

export interface FutureMeGenerateResponse {
	resultId: string;
	status: FutureMeResultStatus;
}

export interface FutureMeResultResponse {
	id: string;
	status: FutureMeResultStatus;
	imageUrl?: string;
	message?: string;
	role?: string;
	scene?: string;
	style?: string;
	customIdea?: string;
	imageModel?: string;
}
