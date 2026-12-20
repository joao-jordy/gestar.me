import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IEspecialidadeMedica } from '../especialidade-medica.model';
import { EspecialidadeMedicaService } from '../service/especialidade-medica.service';

import { EspecialidadeMedicaFormGroup, EspecialidadeMedicaFormService } from './especialidade-medica-form.service';

@Component({
  selector: 'jhi-especialidade-medica-update',
  templateUrl: './especialidade-medica-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class EspecialidadeMedicaUpdate implements OnInit {
  readonly isSaving = signal(false);
  especialidadeMedica: IEspecialidadeMedica | null = null;

  protected especialidadeMedicaService = inject(EspecialidadeMedicaService);
  protected especialidadeMedicaFormService = inject(EspecialidadeMedicaFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: EspecialidadeMedicaFormGroup = this.especialidadeMedicaFormService.createEspecialidadeMedicaFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ especialidadeMedica }) => {
      this.especialidadeMedica = especialidadeMedica;
      if (especialidadeMedica) {
        this.updateForm(especialidadeMedica);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const especialidadeMedica = this.especialidadeMedicaFormService.getEspecialidadeMedica(this.editForm);
    if (especialidadeMedica.id === null) {
      this.subscribeToSaveResponse(this.especialidadeMedicaService.create(especialidadeMedica));
    } else {
      this.subscribeToSaveResponse(this.especialidadeMedicaService.update(especialidadeMedica));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IEspecialidadeMedica | null>): void {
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

  protected updateForm(especialidadeMedica: IEspecialidadeMedica): void {
    this.especialidadeMedica = especialidadeMedica;
    this.especialidadeMedicaFormService.resetForm(this.editForm, especialidadeMedica);
  }
}
