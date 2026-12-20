import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IPosicaoDeParto } from '../posicao-de-parto.model';
import { PosicaoDePartoService } from '../service/posicao-de-parto.service';

import { PosicaoDePartoFormGroup, PosicaoDePartoFormService } from './posicao-de-parto-form.service';

@Component({
  selector: 'jhi-posicao-de-parto-update',
  templateUrl: './posicao-de-parto-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class PosicaoDePartoUpdate implements OnInit {
  readonly isSaving = signal(false);
  posicaoDeParto: IPosicaoDeParto | null = null;

  protected posicaoDePartoService = inject(PosicaoDePartoService);
  protected posicaoDePartoFormService = inject(PosicaoDePartoFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: PosicaoDePartoFormGroup = this.posicaoDePartoFormService.createPosicaoDePartoFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ posicaoDeParto }) => {
      this.posicaoDeParto = posicaoDeParto;
      if (posicaoDeParto) {
        this.updateForm(posicaoDeParto);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const posicaoDeParto = this.posicaoDePartoFormService.getPosicaoDeParto(this.editForm);
    if (posicaoDeParto.id === null) {
      this.subscribeToSaveResponse(this.posicaoDePartoService.create(posicaoDeParto));
    } else {
      this.subscribeToSaveResponse(this.posicaoDePartoService.update(posicaoDeParto));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IPosicaoDeParto | null>): void {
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

  protected updateForm(posicaoDeParto: IPosicaoDeParto): void {
    this.posicaoDeParto = posicaoDeParto;
    this.posicaoDePartoFormService.resetForm(this.editForm, posicaoDeParto);
  }
}
