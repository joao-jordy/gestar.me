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
import { IIntercorrenciaDoParto } from '../intercorrencia-do-parto.model';
import { IntercorrenciaDoPartoService } from '../service/intercorrencia-do-parto.service';

import { IntercorrenciaDoPartoFormGroup, IntercorrenciaDoPartoFormService } from './intercorrencia-do-parto-form.service';

@Component({
  selector: 'jhi-intercorrencia-do-parto-update',
  templateUrl: './intercorrencia-do-parto-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class IntercorrenciaDoPartoUpdate implements OnInit {
  readonly isSaving = signal(false);
  intercorrenciaDoParto: IIntercorrenciaDoParto | null = null;

  registroDePartosSharedCollection = signal<IRegistroDeParto[]>([]);

  protected intercorrenciaDoPartoService = inject(IntercorrenciaDoPartoService);
  protected intercorrenciaDoPartoFormService = inject(IntercorrenciaDoPartoFormService);
  protected registroDePartoService = inject(RegistroDePartoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: IntercorrenciaDoPartoFormGroup = this.intercorrenciaDoPartoFormService.createIntercorrenciaDoPartoFormGroup();

  compareRegistroDeParto = (o1: IRegistroDeParto | null, o2: IRegistroDeParto | null): boolean =>
    this.registroDePartoService.compareRegistroDeParto(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ intercorrenciaDoParto }) => {
      this.intercorrenciaDoParto = intercorrenciaDoParto;
      if (intercorrenciaDoParto) {
        this.updateForm(intercorrenciaDoParto);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const intercorrenciaDoParto = this.intercorrenciaDoPartoFormService.getIntercorrenciaDoParto(this.editForm);
    if (intercorrenciaDoParto.id === null) {
      this.subscribeToSaveResponse(this.intercorrenciaDoPartoService.create(intercorrenciaDoParto));
    } else {
      this.subscribeToSaveResponse(this.intercorrenciaDoPartoService.update(intercorrenciaDoParto));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IIntercorrenciaDoParto | null>): void {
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

  protected updateForm(intercorrenciaDoParto: IIntercorrenciaDoParto): void {
    this.intercorrenciaDoParto = intercorrenciaDoParto;
    this.intercorrenciaDoPartoFormService.resetForm(this.editForm, intercorrenciaDoParto);

    this.registroDePartosSharedCollection.update(registroDePartos =>
      this.registroDePartoService.addRegistroDePartoToCollectionIfMissing<IRegistroDeParto>(
        registroDePartos,
        ...(intercorrenciaDoParto.registroDePartos ?? []),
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
            ...(this.intercorrenciaDoParto?.registroDePartos ?? []),
          ),
        ),
      )
      .subscribe((registroDePartos: IRegistroDeParto[]) => this.registroDePartosSharedCollection.set(registroDePartos));
  }
}
