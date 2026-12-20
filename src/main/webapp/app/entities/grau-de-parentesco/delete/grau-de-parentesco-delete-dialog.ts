import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap/modal';

import { ITEM_DELETED_EVENT } from 'app/config';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IGrauDeParentesco } from '../grau-de-parentesco.model';
import { GrauDeParentescoService } from '../service/grau-de-parentesco.service';

@Component({
  templateUrl: './grau-de-parentesco-delete-dialog.html',
  imports: [TranslateDirective, FormsModule, FontAwesomeModule, AlertError],
})
export class GrauDeParentescoDeleteDialog {
  grauDeParentesco?: IGrauDeParentesco;

  protected readonly grauDeParentescoService = inject(GrauDeParentescoService);
  protected readonly activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.grauDeParentescoService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
