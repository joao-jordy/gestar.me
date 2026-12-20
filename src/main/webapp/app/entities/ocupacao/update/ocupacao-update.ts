import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IOcupacao } from '../ocupacao.model';
import { OcupacaoService } from '../service/ocupacao.service';

import { OcupacaoFormGroup, OcupacaoFormService } from './ocupacao-form.service';

@Component({
  selector: 'jhi-ocupacao-update',
  templateUrl: './ocupacao-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class OcupacaoUpdate implements OnInit {
  readonly isSaving = signal(false);
  ocupacao: IOcupacao | null = null;

  protected ocupacaoService = inject(OcupacaoService);
  protected ocupacaoFormService = inject(OcupacaoFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: OcupacaoFormGroup = this.ocupacaoFormService.createOcupacaoFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ ocupacao }) => {
      this.ocupacao = ocupacao;
      if (ocupacao) {
        this.updateForm(ocupacao);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const ocupacao = this.ocupacaoFormService.getOcupacao(this.editForm);
    if (ocupacao.id === null) {
      this.subscribeToSaveResponse(this.ocupacaoService.create(ocupacao));
    } else {
      this.subscribeToSaveResponse(this.ocupacaoService.update(ocupacao));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IOcupacao | null>): void {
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

  protected updateForm(ocupacao: IOcupacao): void {
    this.ocupacao = ocupacao;
    this.ocupacaoFormService.resetForm(this.editForm, ocupacao);
  }
}
