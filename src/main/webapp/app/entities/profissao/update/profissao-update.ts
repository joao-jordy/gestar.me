import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IProfissao } from '../profissao.model';
import { ProfissaoService } from '../service/profissao.service';

import { ProfissaoFormGroup, ProfissaoFormService } from './profissao-form.service';

@Component({
  selector: 'jhi-profissao-update',
  templateUrl: './profissao-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class ProfissaoUpdate implements OnInit {
  readonly isSaving = signal(false);
  profissao: IProfissao | null = null;

  protected profissaoService = inject(ProfissaoService);
  protected profissaoFormService = inject(ProfissaoFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: ProfissaoFormGroup = this.profissaoFormService.createProfissaoFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ profissao }) => {
      this.profissao = profissao;
      if (profissao) {
        this.updateForm(profissao);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const profissao = this.profissaoFormService.getProfissao(this.editForm);
    if (profissao.id === null) {
      this.subscribeToSaveResponse(this.profissaoService.create(profissao));
    } else {
      this.subscribeToSaveResponse(this.profissaoService.update(profissao));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IProfissao | null>): void {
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

  protected updateForm(profissao: IProfissao): void {
    this.profissao = profissao;
    this.profissaoFormService.resetForm(this.editForm, profissao);
  }
}
