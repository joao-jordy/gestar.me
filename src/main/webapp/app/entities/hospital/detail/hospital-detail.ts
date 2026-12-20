import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IHospital } from '../hospital.model';

@Component({
  selector: 'jhi-hospital-detail',
  templateUrl: './hospital-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink],
})
export class HospitalDetail {
  readonly hospital = input<IHospital | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
