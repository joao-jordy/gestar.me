import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap/modal';

import { ITEM_DELETED_EVENT } from 'app/config';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IAspectoDoRecemNascido } from '../aspecto-do-recem-nascido.model';
import { AspectoDoRecemNascidoService } from '../service/aspecto-do-recem-nascido.service';

@Component({
  templateUrl: './aspecto-do-recem-nascido-delete-dialog.html',
  imports: [TranslateDirective, FormsModule, FontAwesomeModule, AlertError],
})
export class AspectoDoRecemNascidoDeleteDialog {
  aspectoDoRecemNascido?: IAspectoDoRecemNascido;

  protected readonly aspectoDoRecemNascidoService = inject(AspectoDoRecemNascidoService);
  protected readonly activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.aspectoDoRecemNascidoService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
