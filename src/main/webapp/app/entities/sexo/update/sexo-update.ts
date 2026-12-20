import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { SexoService } from '../service/sexo.service';
import { ISexo } from '../sexo.model';

import { SexoFormGroup, SexoFormService } from './sexo-form.service';

@Component({
  selector: 'jhi-sexo-update',
  templateUrl: './sexo-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class SexoUpdate implements OnInit {
  readonly isSaving = signal(false);
  sexo: ISexo | null = null;

  protected sexoService = inject(SexoService);
  protected sexoFormService = inject(SexoFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: SexoFormGroup = this.sexoFormService.createSexoFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ sexo }) => {
      this.sexo = sexo;
      if (sexo) {
        this.updateForm(sexo);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const sexo = this.sexoFormService.getSexo(this.editForm);
    if (sexo.id === null) {
      this.subscribeToSaveResponse(this.sexoService.create(sexo));
    } else {
      this.subscribeToSaveResponse(this.sexoService.update(sexo));
    }
  }

  protected subscribeToSaveResponse(result: Observable<ISexo | null>): void {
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

  protected updateForm(sexo: ISexo): void {
    this.sexo = sexo;
    this.sexoFormService.resetForm(this.editForm, sexo);
  }
}
