import { Injectable, signal } from '@angular/core';
import { COMPANY_FALLBACK } from './company.const';
import { Company } from './company.interface';

@Injectable({
	providedIn: 'root',
})
export class CompanyService {
	readonly company = signal<Company>(COMPANY_FALLBACK);
}
