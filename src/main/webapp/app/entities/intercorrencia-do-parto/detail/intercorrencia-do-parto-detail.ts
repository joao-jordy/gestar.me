import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IIntercorrenciaDoParto } from '../intercorrencia-do-parto.model';

@Component({
  selector: 'jhi-intercorrencia-do-parto-detail',
  templateUrl: './intercorrencia-do-parto-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class IntercorrenciaDoPartoDetail {
  readonly intercorrenciaDoParto = input<IIntercorrenciaDoParto | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
