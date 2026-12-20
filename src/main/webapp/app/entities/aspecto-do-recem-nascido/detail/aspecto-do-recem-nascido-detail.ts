import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IAspectoDoRecemNascido } from '../aspecto-do-recem-nascido.model';

@Component({
  selector: 'jhi-aspecto-do-recem-nascido-detail',
  templateUrl: './aspecto-do-recem-nascido-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class AspectoDoRecemNascidoDetail {
  readonly aspectoDoRecemNascido = input<IAspectoDoRecemNascido | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
