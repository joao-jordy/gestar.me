import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { ILocalDeNascimento } from '../local-de-nascimento.model';

@Component({
  selector: 'jhi-local-de-nascimento-detail',
  templateUrl: './local-de-nascimento-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class LocalDeNascimentoDetail {
  readonly localDeNascimento = input<ILocalDeNascimento | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
