import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IIntercorrenciaDaGestacao } from '../intercorrencia-da-gestacao.model';

@Component({
  selector: 'jhi-intercorrencia-da-gestacao-detail',
  templateUrl: './intercorrencia-da-gestacao-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class IntercorrenciaDaGestacaoDetail {
  readonly intercorrenciaDaGestacao = input<IIntercorrenciaDaGestacao | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
