import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IGrauDeParentesco } from '../grau-de-parentesco.model';

@Component({
  selector: 'jhi-grau-de-parentesco-detail',
  templateUrl: './grau-de-parentesco-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class GrauDeParentescoDetail {
  readonly grauDeParentesco = input<IGrauDeParentesco | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
