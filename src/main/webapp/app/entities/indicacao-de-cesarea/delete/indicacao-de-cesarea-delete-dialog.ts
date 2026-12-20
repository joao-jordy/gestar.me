import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap/modal';

import { ITEM_DELETED_EVENT } from 'app/config';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IIndicacaoDeCesarea } from '../indicacao-de-cesarea.model';
import { IndicacaoDeCesareaService } from '../service/indicacao-de-cesarea.service';

@Component({
  templateUrl: './indicacao-de-cesarea-delete-dialog.html',
  imports: [TranslateDirective, FormsModule, FontAwesomeModule, AlertError],
})
export class IndicacaoDeCesareaDeleteDialog {
  indicacaoDeCesarea?: IIndicacaoDeCesarea;

  protected readonly indicacaoDeCesareaService = inject(IndicacaoDeCesareaService);
  protected readonly activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.indicacaoDeCesareaService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
