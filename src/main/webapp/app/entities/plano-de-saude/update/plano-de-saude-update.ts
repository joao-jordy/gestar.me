import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IPlanoDeSaude } from '../plano-de-saude.model';
import { PlanoDeSaudeService } from '../service/plano-de-saude.service';

import { PlanoDeSaudeFormGroup, PlanoDeSaudeFormService } from './plano-de-saude-form.service';

@Component({
  selector: 'jhi-plano-de-saude-update',
  templateUrl: './plano-de-saude-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class PlanoDeSaudeUpdate implements OnInit {
  readonly isSaving = signal(false);
  planoDeSaude: IPlanoDeSaude | null = null;

  protected planoDeSaudeService = inject(PlanoDeSaudeService);
  protected planoDeSaudeFormService = inject(PlanoDeSaudeFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: PlanoDeSaudeFormGroup = this.planoDeSaudeFormService.createPlanoDeSaudeFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ planoDeSaude }) => {
      this.planoDeSaude = planoDeSaude;
      if (planoDeSaude) {
        this.updateForm(planoDeSaude);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const planoDeSaude = this.planoDeSaudeFormService.getPlanoDeSaude(this.editForm);
    if (planoDeSaude.id === null) {
      this.subscribeToSaveResponse(this.planoDeSaudeService.create(planoDeSaude));
    } else {
      this.subscribeToSaveResponse(this.planoDeSaudeService.update(planoDeSaude));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IPlanoDeSaude | null>): void {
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

  protected updateForm(planoDeSaude: IPlanoDeSaude): void {
    this.planoDeSaude = planoDeSaude;
    this.planoDeSaudeFormService.resetForm(this.editForm, planoDeSaude);
  }
}
