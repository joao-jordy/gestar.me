import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IAntecedenteDeSaude } from '../antecedente-de-saude.model';

@Component({
  selector: 'jhi-antecedente-de-saude-detail',
  templateUrl: './antecedente-de-saude-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class AntecedenteDeSaudeDetail {
  readonly antecedenteDeSaude = input<IAntecedenteDeSaude | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
