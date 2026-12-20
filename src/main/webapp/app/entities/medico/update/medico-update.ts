import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { IEspecialidadeMedica } from 'app/entities/especialidade-medica/especialidade-medica.model';
import { EspecialidadeMedicaService } from 'app/entities/especialidade-medica/service/especialidade-medica.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IMedico } from '../medico.model';
import { MedicoService } from '../service/medico.service';

import { MedicoFormGroup, MedicoFormService } from './medico-form.service';

@Component({
  selector: 'jhi-medico-update',
  templateUrl: './medico-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class MedicoUpdate implements OnInit {
  readonly isSaving = signal(false);
  medico: IMedico | null = null;

  especialidadeMedicasSharedCollection = signal<IEspecialidadeMedica[]>([]);

  protected medicoService = inject(MedicoService);
  protected medicoFormService = inject(MedicoFormService);
  protected especialidadeMedicaService = inject(EspecialidadeMedicaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: MedicoFormGroup = this.medicoFormService.createMedicoFormGroup();

  compareEspecialidadeMedica = (o1: IEspecialidadeMedica | null, o2: IEspecialidadeMedica | null): boolean =>
    this.especialidadeMedicaService.compareEspecialidadeMedica(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ medico }) => {
      this.medico = medico;
      if (medico) {
        this.updateForm(medico);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const medico = this.medicoFormService.getMedico(this.editForm);
    if (medico.id === null) {
      this.subscribeToSaveResponse(this.medicoService.create(medico));
    } else {
      this.subscribeToSaveResponse(this.medicoService.update(medico));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IMedico | null>): void {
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

  protected updateForm(medico: IMedico): void {
    this.medico = medico;
    this.medicoFormService.resetForm(this.editForm, medico);

    this.especialidadeMedicasSharedCollection.update(especialidadeMedicas =>
      this.especialidadeMedicaService.addEspecialidadeMedicaToCollectionIfMissing<IEspecialidadeMedica>(
        especialidadeMedicas,
        medico.especialidadeMedica,
      ),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.especialidadeMedicaService
      .query()
      .pipe(map((res: HttpResponse<IEspecialidadeMedica[]>) => res.body ?? []))
      .pipe(
        map((especialidadeMedicas: IEspecialidadeMedica[]) =>
          this.especialidadeMedicaService.addEspecialidadeMedicaToCollectionIfMissing<IEspecialidadeMedica>(
            especialidadeMedicas,
            this.medico?.especialidadeMedica,
          ),
        ),
      )
      .subscribe((especialidadeMedicas: IEspecialidadeMedica[]) => this.especialidadeMedicasSharedCollection.set(especialidadeMedicas));
  }
}
