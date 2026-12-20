import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { INivelDeEscolaridade } from '../nivel-de-escolaridade.model';
import { NivelDeEscolaridadeService } from '../service/nivel-de-escolaridade.service';

import { NivelDeEscolaridadeFormGroup, NivelDeEscolaridadeFormService } from './nivel-de-escolaridade-form.service';

@Component({
  selector: 'jhi-nivel-de-escolaridade-update',
  templateUrl: './nivel-de-escolaridade-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class NivelDeEscolaridadeUpdate implements OnInit {
  readonly isSaving = signal(false);
  nivelDeEscolaridade: INivelDeEscolaridade | null = null;

  protected nivelDeEscolaridadeService = inject(NivelDeEscolaridadeService);
  protected nivelDeEscolaridadeFormService = inject(NivelDeEscolaridadeFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: NivelDeEscolaridadeFormGroup = this.nivelDeEscolaridadeFormService.createNivelDeEscolaridadeFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ nivelDeEscolaridade }) => {
      this.nivelDeEscolaridade = nivelDeEscolaridade;
      if (nivelDeEscolaridade) {
        this.updateForm(nivelDeEscolaridade);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const nivelDeEscolaridade = this.nivelDeEscolaridadeFormService.getNivelDeEscolaridade(this.editForm);
    if (nivelDeEscolaridade.id === null) {
      this.subscribeToSaveResponse(this.nivelDeEscolaridadeService.create(nivelDeEscolaridade));
    } else {
      this.subscribeToSaveResponse(this.nivelDeEscolaridadeService.update(nivelDeEscolaridade));
    }
  }

  protected subscribeToSaveResponse(result: Observable<INivelDeEscolaridade | null>): void {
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

  protected updateForm(nivelDeEscolaridade: INivelDeEscolaridade): void {
    this.nivelDeEscolaridade = nivelDeEscolaridade;
    this.nivelDeEscolaridadeFormService.resetForm(this.editForm, nivelDeEscolaridade);
  }
}
