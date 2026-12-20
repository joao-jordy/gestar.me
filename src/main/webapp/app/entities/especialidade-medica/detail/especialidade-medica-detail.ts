import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IEspecialidadeMedica } from '../especialidade-medica.model';

@Component({
  selector: 'jhi-especialidade-medica-detail',
  templateUrl: './especialidade-medica-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class EspecialidadeMedicaDetail {
  readonly especialidadeMedica = input<IEspecialidadeMedica | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
