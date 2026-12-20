import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IIntercorrenciaDaGestacao } from '../intercorrencia-da-gestacao.model';
import { IntercorrenciaDaGestacaoService } from '../service/intercorrencia-da-gestacao.service';

import { IntercorrenciaDaGestacaoFormGroup, IntercorrenciaDaGestacaoFormService } from './intercorrencia-da-gestacao-form.service';

@Component({
  selector: 'jhi-intercorrencia-da-gestacao-update',
  templateUrl: './intercorrencia-da-gestacao-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class IntercorrenciaDaGestacaoUpdate implements OnInit {
  readonly isSaving = signal(false);
  intercorrenciaDaGestacao: IIntercorrenciaDaGestacao | null = null;

  protected intercorrenciaDaGestacaoService = inject(IntercorrenciaDaGestacaoService);
  protected intercorrenciaDaGestacaoFormService = inject(IntercorrenciaDaGestacaoFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: IntercorrenciaDaGestacaoFormGroup = this.intercorrenciaDaGestacaoFormService.createIntercorrenciaDaGestacaoFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ intercorrenciaDaGestacao }) => {
      this.intercorrenciaDaGestacao = intercorrenciaDaGestacao;
      if (intercorrenciaDaGestacao) {
        this.updateForm(intercorrenciaDaGestacao);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const intercorrenciaDaGestacao = this.intercorrenciaDaGestacaoFormService.getIntercorrenciaDaGestacao(this.editForm);
    if (intercorrenciaDaGestacao.id === null) {
      this.subscribeToSaveResponse(this.intercorrenciaDaGestacaoService.create(intercorrenciaDaGestacao));
    } else {
      this.subscribeToSaveResponse(this.intercorrenciaDaGestacaoService.update(intercorrenciaDaGestacao));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IIntercorrenciaDaGestacao | null>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving.set(false);
  }

  protected updateForm(intercorrenciaDaGestacao: IIntercorrenciaDaGestacao): void {
    this.intercorrenciaDaGestacao = intercorrenciaDaGestacao;
    this.intercorrenciaDaGestacaoFormService.resetForm(this.editForm, intercorrenciaDaGestacao);
  }
}
