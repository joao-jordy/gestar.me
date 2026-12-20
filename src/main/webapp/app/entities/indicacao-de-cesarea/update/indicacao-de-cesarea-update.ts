import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { IRegistroDeParto } from 'app/entities/registro-de-parto/registro-de-parto.model';
import { RegistroDePartoService } from 'app/entities/registro-de-parto/service/registro-de-parto.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IIndicacaoDeCesarea } from '../indicacao-de-cesarea.model';
import { IndicacaoDeCesareaService } from '../service/indicacao-de-cesarea.service';

import { IndicacaoDeCesareaFormGroup, IndicacaoDeCesareaFormService } from './indicacao-de-cesarea-form.service';

@Component({
  selector: 'jhi-indicacao-de-cesarea-update',
  templateUrl: './indicacao-de-cesarea-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class IndicacaoDeCesareaUpdate implements OnInit {
  readonly isSaving = signal(false);
  indicacaoDeCesarea: IIndicacaoDeCesarea | null = null;

  registroDePartosSharedCollection = signal<IRegistroDeParto[]>([]);

  protected indicacaoDeCesareaService = inject(IndicacaoDeCesareaService);
  protected indicacaoDeCesareaFormService = inject(IndicacaoDeCesareaFormService);
  protected registroDePartoService = inject(RegistroDePartoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: IndicacaoDeCesareaFormGroup = this.indicacaoDeCesareaFormService.createIndicacaoDeCesareaFormGroup();

  compareRegistroDeParto = (o1: IRegistroDeParto | null, o2: IRegistroDeParto | null): boolean =>
    this.registroDePartoService.compareRegistroDeParto(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ indicacaoDeCesarea }) => {
      this.indicacaoDeCesarea = indicacaoDeCesarea;
      if (indicacaoDeCesarea) {
        this.updateForm(indicacaoDeCesarea);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const indicacaoDeCesarea = this.indicacaoDeCesareaFormService.getIndicacaoDeCesarea(this.editForm);
    if (indicacaoDeCesarea.id === null) {
      this.subscribeToSaveResponse(this.indicacaoDeCesareaService.create(indicacaoDeCesarea));
    } else {
      this.subscribeToSaveResponse(this.indicacaoDeCesareaService.update(indicacaoDeCesarea));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IIndicacaoDeCesarea | null>): void {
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

  protected updateForm(indicacaoDeCesarea: IIndicacaoDeCesarea): void {
    this.indicacaoDeCesarea = indicacaoDeCesarea;
    this.indicacaoDeCesareaFormService.resetForm(this.editForm, indicacaoDeCesarea);

    this.registroDePartosSharedCollection.update(registroDePartos =>
      this.registroDePartoService.addRegistroDePartoToCollectionIfMissing<IRegistroDeParto>(
        registroDePartos,
        ...(indicacaoDeCesarea.registroDePartos ?? []),
      ),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.registroDePartoService
      .query()
      .pipe(map((res: HttpResponse<IRegistroDeParto[]>) => res.body ?? []))
      .pipe(
        map((registroDePartos: IRegistroDeParto[]) =>
          this.registroDePartoService.addRegistroDePartoToCollectionIfMissing<IRegistroDeParto>(
            registroDePartos,
            ...(this.indicacaoDeCesarea?.registroDePartos ?? []),
          ),
        ),
      )
      .subscribe((registroDePartos: IRegistroDeParto[]) => this.registroDePartosSharedCollection.set(registroDePartos));
  }
}
