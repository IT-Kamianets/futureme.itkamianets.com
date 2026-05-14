import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
	imports: [RouterLink],
	templateUrl: './request-failed.component.html',
	styleUrl: './request-failed.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestFailedComponent {}
