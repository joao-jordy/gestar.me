import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap/modal';

import { ITEM_DELETED_EVENT } from 'app/config';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IAvaliacaoDaGestacao } from '../avaliacao-da-gestacao.model';
import { AvaliacaoDaGestacaoService } from '../service/avaliacao-da-gestacao.service';

@Component({
  templateUrl: './avaliacao-da-gestacao-delete-dialog.html',
  imports: [TranslateDirective, FormsModule, FontAwesomeModule, AlertError],
})
export class AvaliacaoDaGestacaoDeleteDialog {
  avaliacaoDaGestacao?: IAvaliacaoDaGestacao;

  protected readonly avaliacaoDaGestacaoService = inject(AvaliacaoDaGestacaoService);
  protected readonly activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.avaliacaoDaGestacaoService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
