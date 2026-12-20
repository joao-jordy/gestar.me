import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { ISexo } from '../sexo.model';

@Component({
  selector: 'jhi-sexo-detail',
  templateUrl: './sexo-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class SexoDetail {
  readonly sexo = input<ISexo | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
