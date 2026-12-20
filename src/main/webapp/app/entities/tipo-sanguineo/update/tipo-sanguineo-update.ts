import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { TipoSanguineoService } from '../service/tipo-sanguineo.service';
import { ITipoSanguineo } from '../tipo-sanguineo.model';

import { TipoSanguineoFormGroup, TipoSanguineoFormService } from './tipo-sanguineo-form.service';

@Component({
  selector: 'jhi-tipo-sanguineo-update',
  templateUrl: './tipo-sanguineo-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class TipoSanguineoUpdate implements OnInit {
  readonly isSaving = signal(false);
  tipoSanguineo: ITipoSanguineo | null = null;

  protected tipoSanguineoService = inject(TipoSanguineoService);
  protected tipoSanguineoFormService = inject(TipoSanguineoFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: TipoSanguineoFormGroup = this.tipoSanguineoFormService.createTipoSanguineoFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ tipoSanguineo }) => {
      this.tipoSanguineo = tipoSanguineo;
      if (tipoSanguineo) {
        this.updateForm(tipoSanguineo);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const tipoSanguineo = this.tipoSanguineoFormService.getTipoSanguineo(this.editForm);
    if (tipoSanguineo.id === null) {
      this.subscribeToSaveResponse(this.tipoSanguineoService.create(tipoSanguineo));
    } else {
      this.subscribeToSaveResponse(this.tipoSanguineoService.update(tipoSanguineo));
    }
  }

  protected subscribeToSaveResponse(result: Observable<ITipoSanguineo | null>): void {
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

  protected updateForm(tipoSanguineo: ITipoSanguineo): void {
    this.tipoSanguineo = tipoSanguineo;
    this.tipoSanguineoFormService.resetForm(this.editForm, tipoSanguineo);
  }
}
