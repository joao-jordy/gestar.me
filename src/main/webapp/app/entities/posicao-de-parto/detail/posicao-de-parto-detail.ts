import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IPosicaoDeParto } from '../posicao-de-parto.model';

@Component({
  selector: 'jhi-posicao-de-parto-detail',
  templateUrl: './posicao-de-parto-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class PosicaoDePartoDetail {
  readonly posicaoDeParto = input<IPosicaoDeParto | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
