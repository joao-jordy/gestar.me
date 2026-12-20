import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IPlanoDeSaude } from '../plano-de-saude.model';

@Component({
  selector: 'jhi-plano-de-saude-detail',
  templateUrl: './plano-de-saude-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class PlanoDeSaudeDetail {
  readonly planoDeSaude = input<IPlanoDeSaude | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
