import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IBebe } from '../bebe.model';

@Component({
  selector: 'jhi-bebe-detail',
  templateUrl: './bebe-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class BebeDetail {
  readonly bebe = input<IBebe | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
