import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap/modal';

import { ITEM_DELETED_EVENT } from 'app/config';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IIntercorrenciaDoParto } from '../intercorrencia-do-parto.model';
import { IntercorrenciaDoPartoService } from '../service/intercorrencia-do-parto.service';

@Component({
  templateUrl: './intercorrencia-do-parto-delete-dialog.html',
  imports: [TranslateDirective, FormsModule, FontAwesomeModule, AlertError],
})
export class IntercorrenciaDoPartoDeleteDialog {
  intercorrenciaDoParto?: IIntercorrenciaDoParto;

  protected readonly intercorrenciaDoPartoService = inject(IntercorrenciaDoPartoService);
  protected readonly activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.intercorrenciaDoPartoService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
