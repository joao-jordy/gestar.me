import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap/modal';

import { ITEM_DELETED_EVENT } from 'app/config';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IAntecedenteDeSaude } from '../antecedente-de-saude.model';
import { AntecedenteDeSaudeService } from '../service/antecedente-de-saude.service';

@Component({
  templateUrl: './antecedente-de-saude-delete-dialog.html',
  imports: [TranslateDirective, FormsModule, FontAwesomeModule, AlertError],
})
export class AntecedenteDeSaudeDeleteDialog {
  antecedenteDeSaude?: IAntecedenteDeSaude;

  protected readonly antecedenteDeSaudeService = inject(AntecedenteDeSaudeService);
  protected readonly activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.antecedenteDeSaudeService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
