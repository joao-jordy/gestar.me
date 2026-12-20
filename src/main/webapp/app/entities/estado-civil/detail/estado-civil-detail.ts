import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IEstadoCivil } from '../estado-civil.model';

@Component({
  selector: 'jhi-estado-civil-detail',
  templateUrl: './estado-civil-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class EstadoCivilDetail {
  readonly estadoCivil = input<IEstadoCivil | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
