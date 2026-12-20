import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap/modal';

import { ITEM_DELETED_EVENT } from 'app/config';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IEspecialidadeMedica } from '../especialidade-medica.model';
import { EspecialidadeMedicaService } from '../service/especialidade-medica.service';

@Component({
  templateUrl: './especialidade-medica-delete-dialog.html',
  imports: [TranslateDirective, FormsModule, FontAwesomeModule, AlertError],
})
export class EspecialidadeMedicaDeleteDialog {
  especialidadeMedica?: IEspecialidadeMedica;

  protected readonly especialidadeMedicaService = inject(EspecialidadeMedicaService);
  protected readonly activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.especialidadeMedicaService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
