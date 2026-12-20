import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { ITipoSanguineo } from '../tipo-sanguineo.model';

@Component({
  selector: 'jhi-tipo-sanguineo-detail',
  templateUrl: './tipo-sanguineo-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class TipoSanguineoDetail {
  readonly tipoSanguineo = input<ITipoSanguineo | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
