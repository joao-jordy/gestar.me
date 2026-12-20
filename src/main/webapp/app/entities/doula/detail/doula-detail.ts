import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IDoula } from '../doula.model';

@Component({
  selector: 'jhi-doula-detail',
  templateUrl: './doula-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class DoulaDetail {
  readonly doula = input<IDoula | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
