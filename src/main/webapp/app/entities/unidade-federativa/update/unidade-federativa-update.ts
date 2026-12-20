import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { UnidadeFederativaService } from '../service/unidade-federativa.service';
import { IUnidadeFederativa } from '../unidade-federativa.model';

import { UnidadeFederativaFormGroup, UnidadeFederativaFormService } from './unidade-federativa-form.service';

@Component({
  selector: 'jhi-unidade-federativa-update',
  templateUrl: './unidade-federativa-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class UnidadeFederativaUpdate implements OnInit {
  readonly isSaving = signal(false);
  unidadeFederativa: IUnidadeFederativa | null = null;

  protected unidadeFederativaService = inject(UnidadeFederativaService);
  protected unidadeFederativaFormService = inject(UnidadeFederativaFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: UnidadeFederativaFormGroup = this.unidadeFederativaFormService.createUnidadeFederativaFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ unidadeFederativa }) => {
      this.unidadeFederativa = unidadeFederativa;
      if (unidadeFederativa) {
        this.updateForm(unidadeFederativa);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const unidadeFederativa = this.unidadeFederativaFormService.getUnidadeFederativa(this.editForm);
    if (unidadeFederativa.id === null) {
      this.subscribeToSaveResponse(this.unidadeFederativaService.create(unidadeFederativa));
    } else {
      this.subscribeToSaveResponse(this.unidadeFederativaService.update(unidadeFederativa));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IUnidadeFederativa | null>): void {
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

  protected updateForm(unidadeFederativa: IUnidadeFederativa): void {
    this.unidadeFederativa = unidadeFederativa;
    this.unidadeFederativaFormService.resetForm(this.editForm, unidadeFederativa);
  }
}
