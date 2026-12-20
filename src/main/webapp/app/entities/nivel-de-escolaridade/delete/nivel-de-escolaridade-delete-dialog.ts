import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap/modal';

import { ITEM_DELETED_EVENT } from 'app/config';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { INivelDeEscolaridade } from '../nivel-de-escolaridade.model';
import { NivelDeEscolaridadeService } from '../service/nivel-de-escolaridade.service';

@Component({
  templateUrl: './nivel-de-escolaridade-delete-dialog.html',
  imports: [TranslateDirective, FormsModule, FontAwesomeModule, AlertError],
})
export class NivelDeEscolaridadeDeleteDialog {
  nivelDeEscolaridade?: INivelDeEscolaridade;

  protected readonly nivelDeEscolaridadeService = inject(NivelDeEscolaridadeService);
  protected readonly activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.nivelDeEscolaridadeService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
