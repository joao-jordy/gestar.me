import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { UnidadeFederativaService } from 'app/entities/unidade-federativa/service/unidade-federativa.service';
import { IUnidadeFederativa } from 'app/entities/unidade-federativa/unidade-federativa.model';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IHospital } from '../hospital.model';
import { HospitalService } from '../service/hospital.service';

import { HospitalFormGroup, HospitalFormService } from './hospital-form.service';

@Component({
  selector: 'jhi-hospital-update',
  templateUrl: './hospital-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class HospitalUpdate implements OnInit {
  readonly isSaving = signal(false);
  hospital: IHospital | null = null;

  unidadeFederativasSharedCollection = signal<IUnidadeFederativa[]>([]);

  protected hospitalService = inject(HospitalService);
  protected hospitalFormService = inject(HospitalFormService);
  protected unidadeFederativaService = inject(UnidadeFederativaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: HospitalFormGroup = this.hospitalFormService.createHospitalFormGroup();

  compareUnidadeFederativa = (o1: IUnidadeFederativa | null, o2: IUnidadeFederativa | null): boolean =>
    this.unidadeFederativaService.compareUnidadeFederativa(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ hospital }) => {
      this.hospital = hospital;
      if (hospital) {
        this.updateForm(hospital);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const hospital = this.hospitalFormService.getHospital(this.editForm);
    if (hospital.id === null) {
      this.subscribeToSaveResponse(this.hospitalService.create(hospital));
    } else {
      this.subscribeToSaveResponse(this.hospitalService.update(hospital));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IHospital | null>): void {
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

  protected updateForm(hospital: IHospital): void {
    this.hospital = hospital;
    this.hospitalFormService.resetForm(this.editForm, hospital);

    this.unidadeFederativasSharedCollection.update(unidadeFederativas =>
      this.unidadeFederativaService.addUnidadeFederativaToCollectionIfMissing<IUnidadeFederativa>(
        unidadeFederativas,
        hospital.unidadeFederativa,
      ),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.unidadeFederativaService
      .query()
      .pipe(map((res: HttpResponse<IUnidadeFederativa[]>) => res.body ?? []))
      .pipe(
        map((unidadeFederativas: IUnidadeFederativa[]) =>
          this.unidadeFederativaService.addUnidadeFederativaToCollectionIfMissing<IUnidadeFederativa>(
            unidadeFederativas,
            this.hospital?.unidadeFederativa,
          ),
        ),
      )
      .subscribe((unidadeFederativas: IUnidadeFederativa[]) => this.unidadeFederativasSharedCollection.set(unidadeFederativas));
  }
}
