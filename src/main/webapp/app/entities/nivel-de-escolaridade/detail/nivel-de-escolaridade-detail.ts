import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { INivelDeEscolaridade } from '../nivel-de-escolaridade.model';

@Component({
  selector: 'jhi-nivel-de-escolaridade-detail',
  templateUrl: './nivel-de-escolaridade-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class NivelDeEscolaridadeDetail {
  readonly nivelDeEscolaridade = input<INivelDeEscolaridade | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
