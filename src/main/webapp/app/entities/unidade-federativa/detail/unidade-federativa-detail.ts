import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IUnidadeFederativa } from '../unidade-federativa.model';

@Component({
  selector: 'jhi-unidade-federativa-detail',
  templateUrl: './unidade-federativa-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class UnidadeFederativaDetail {
  readonly unidadeFederativa = input<IUnidadeFederativa | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
