import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IAvaliacaoDaGestacao } from '../avaliacao-da-gestacao.model';

@Component({
  selector: 'jhi-avaliacao-da-gestacao-detail',
  templateUrl: './avaliacao-da-gestacao-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class AvaliacaoDaGestacaoDetail {
  readonly avaliacaoDaGestacao = input<IAvaliacaoDaGestacao | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
