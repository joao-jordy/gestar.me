import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IGestacao } from '../gestacao.model';

@Component({
  selector: 'jhi-gestacao-detail',
  templateUrl: './gestacao-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class GestacaoDetail {
  readonly gestacao = input<IGestacao | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
