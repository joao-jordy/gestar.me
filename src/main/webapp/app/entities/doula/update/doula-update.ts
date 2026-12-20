import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IDoula } from '../doula.model';
import { DoulaService } from '../service/doula.service';

import { DoulaFormGroup, DoulaFormService } from './doula-form.service';

@Component({
  selector: 'jhi-doula-update',
  templateUrl: './doula-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class DoulaUpdate implements OnInit {
  readonly isSaving = signal(false);
  doula: IDoula | null = null;

  protected doulaService = inject(DoulaService);
  protected doulaFormService = inject(DoulaFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: DoulaFormGroup = this.doulaFormService.createDoulaFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ doula }) => {
      this.doula = doula;
      if (doula) {
        this.updateForm(doula);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const doula = this.doulaFormService.getDoula(this.editForm);
    if (doula.id === null) {
      this.subscribeToSaveResponse(this.doulaService.create(doula));
    } else {
      this.subscribeToSaveResponse(this.doulaService.update(doula));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IDoula | null>): void {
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

  protected updateForm(doula: IDoula): void {
    this.doula = doula;
    this.doulaFormService.resetForm(this.editForm, doula);
  }
}
