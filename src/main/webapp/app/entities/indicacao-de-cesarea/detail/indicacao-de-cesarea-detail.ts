import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IIndicacaoDeCesarea } from '../indicacao-de-cesarea.model';

@Component({
  selector: 'jhi-indicacao-de-cesarea-detail',
  templateUrl: './indicacao-de-cesarea-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class IndicacaoDeCesareaDetail {
  readonly indicacaoDeCesarea = input<IIndicacaoDeCesarea | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
