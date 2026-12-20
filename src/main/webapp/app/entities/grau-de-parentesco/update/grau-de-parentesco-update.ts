import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IGrauDeParentesco } from '../grau-de-parentesco.model';
import { GrauDeParentescoService } from '../service/grau-de-parentesco.service';

import { GrauDeParentescoFormGroup, GrauDeParentescoFormService } from './grau-de-parentesco-form.service';

@Component({
  selector: 'jhi-grau-de-parentesco-update',
  templateUrl: './grau-de-parentesco-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class GrauDeParentescoUpdate implements OnInit {
  readonly isSaving = signal(false);
  grauDeParentesco: IGrauDeParentesco | null = null;

  protected grauDeParentescoService = inject(GrauDeParentescoService);
  protected grauDeParentescoFormService = inject(GrauDeParentescoFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: GrauDeParentescoFormGroup = this.grauDeParentescoFormService.createGrauDeParentescoFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ grauDeParentesco }) => {
      this.grauDeParentesco = grauDeParentesco;
      if (grauDeParentesco) {
        this.updateForm(grauDeParentesco);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const grauDeParentesco = this.grauDeParentescoFormService.getGrauDeParentesco(this.editForm);
    if (grauDeParentesco.id === null) {
      this.subscribeToSaveResponse(this.grauDeParentescoService.create(grauDeParentesco));
    } else {
      this.subscribeToSaveResponse(this.grauDeParentescoService.update(grauDeParentesco));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IGrauDeParentesco | null>): void {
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

  protected updateForm(grauDeParentesco: IGrauDeParentesco): void {
    this.grauDeParentesco = grauDeParentesco;
    this.grauDeParentescoFormService.resetForm(this.editForm, grauDeParentesco);
  }
}
