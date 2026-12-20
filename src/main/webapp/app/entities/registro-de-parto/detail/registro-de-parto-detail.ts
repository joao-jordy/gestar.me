import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IRegistroDeParto } from '../registro-de-parto.model';

@Component({
  selector: 'jhi-registro-de-parto-detail',
  templateUrl: './registro-de-parto-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class RegistroDePartoDetail {
  readonly registroDeParto = input<IRegistroDeParto | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
