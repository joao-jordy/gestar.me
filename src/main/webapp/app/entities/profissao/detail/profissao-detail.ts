import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IProfissao } from '../profissao.model';

@Component({
  selector: 'jhi-profissao-detail',
  templateUrl: './profissao-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class ProfissaoDetail {
  readonly profissao = input<IProfissao | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
