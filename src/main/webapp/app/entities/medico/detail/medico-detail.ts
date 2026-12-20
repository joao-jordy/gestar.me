import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IMedico } from '../medico.model';

@Component({
  selector: 'jhi-medico-detail',
  templateUrl: './medico-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class MedicoDetail {
  readonly medico = input<IMedico | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
