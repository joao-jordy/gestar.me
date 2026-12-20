import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IGestante } from '../gestante.model';

@Component({
  selector: 'jhi-gestante-detail',
  templateUrl: './gestante-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class GestanteDetail {
  readonly gestante = input<IGestante | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
