import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IEstadoCivil } from '../estado-civil.model';
import { EstadoCivilService } from '../service/estado-civil.service';

import { EstadoCivilFormGroup, EstadoCivilFormService } from './estado-civil-form.service';

@Component({
  selector: 'jhi-estado-civil-update',
  templateUrl: './estado-civil-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class EstadoCivilUpdate implements OnInit {
  readonly isSaving = signal(false);
  estadoCivil: IEstadoCivil | null = null;

  protected estadoCivilService = inject(EstadoCivilService);
  protected estadoCivilFormService = inject(EstadoCivilFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: EstadoCivilFormGroup = this.estadoCivilFormService.createEstadoCivilFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ estadoCivil }) => {
      this.estadoCivil = estadoCivil;
      if (estadoCivil) {
        this.updateForm(estadoCivil);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const estadoCivil = this.estadoCivilFormService.getEstadoCivil(this.editForm);
    if (estadoCivil.id === null) {
      this.subscribeToSaveResponse(this.estadoCivilService.create(estadoCivil));
    } else {
      this.subscribeToSaveResponse(this.estadoCivilService.update(estadoCivil));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IEstadoCivil | null>): void {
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

  protected updateForm(estadoCivil: IEstadoCivil): void {
    this.estadoCivil = estadoCivil;
    this.estadoCivilFormService.resetForm(this.editForm, estadoCivil);
  }
}
