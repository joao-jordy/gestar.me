import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { ViaDePartoService } from '../service/via-de-parto.service';
import { IViaDeParto } from '../via-de-parto.model';

import { ViaDePartoFormGroup, ViaDePartoFormService } from './via-de-parto-form.service';

@Component({
  selector: 'jhi-via-de-parto-update',
  templateUrl: './via-de-parto-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class ViaDePartoUpdate implements OnInit {
  readonly isSaving = signal(false);
  viaDeParto: IViaDeParto | null = null;

  protected viaDePartoService = inject(ViaDePartoService);
  protected viaDePartoFormService = inject(ViaDePartoFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: ViaDePartoFormGroup = this.viaDePartoFormService.createViaDePartoFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ viaDeParto }) => {
      this.viaDeParto = viaDeParto;
      if (viaDeParto) {
        this.updateForm(viaDeParto);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const viaDeParto = this.viaDePartoFormService.getViaDeParto(this.editForm);
    if (viaDeParto.id === null) {
      this.subscribeToSaveResponse(this.viaDePartoService.create(viaDeParto));
    } else {
      this.subscribeToSaveResponse(this.viaDePartoService.update(viaDeParto));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IViaDeParto | null>): void {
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

  protected updateForm(viaDeParto: IViaDeParto): void {
    this.viaDeParto = viaDeParto;
    this.viaDePartoFormService.resetForm(this.editForm, viaDeParto);
  }
}
