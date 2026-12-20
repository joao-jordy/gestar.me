import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IViaDeParto } from '../via-de-parto.model';

@Component({
  selector: 'jhi-via-de-parto-detail',
  templateUrl: './via-de-parto-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class ViaDePartoDetail {
  readonly viaDeParto = input<IViaDeParto | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
