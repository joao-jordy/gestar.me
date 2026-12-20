import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { IGestante } from 'app/entities/gestante/gestante.model';
import { GestanteService } from 'app/entities/gestante/service/gestante.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IGestacao } from '../gestacao.model';
import { GestacaoService } from '../service/gestacao.service';

import { GestacaoFormGroup, GestacaoFormService } from './gestacao-form.service';

@Component({
  selector: 'jhi-gestacao-update',
  templateUrl: './gestacao-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class GestacaoUpdate implements OnInit {
  readonly isSaving = signal(false);
  gestacao: IGestacao | null = null;

  gestantesCollection = signal<IGestante[]>([]);

  protected gestacaoService = inject(GestacaoService);
  protected gestacaoFormService = inject(GestacaoFormService);
  protected gestanteService = inject(GestanteService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: GestacaoFormGroup = this.gestacaoFormService.createGestacaoFormGroup();

  compareGestante = (o1: IGestante | null, o2: IGestante | null): boolean => this.gestanteService.compareGestante(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ gestacao }) => {
      this.gestacao = gestacao;
      if (gestacao) {
        this.updateForm(gestacao);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const gestacao = this.gestacaoFormService.getGestacao(this.editForm);
    if (gestacao.id === null) {
      this.subscribeToSaveResponse(this.gestacaoService.create(gestacao));
    } else {
      this.subscribeToSaveResponse(this.gestacaoService.update(gestacao));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IGestacao | null>): void {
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

  protected updateForm(gestacao: IGestacao): void {
    this.gestacao = gestacao;
    this.gestacaoFormService.resetForm(this.editForm, gestacao);

    this.gestantesCollection.set(
      this.gestanteService.addGestanteToCollectionIfMissing<IGestante>(this.gestantesCollection(), gestacao.gestante),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.gestanteService
      .query({ filter: 'gestacao-is-null' })
      .pipe(map((res: HttpResponse<IGestante[]>) => res.body ?? []))
      .pipe(
        map((gestantes: IGestante[]) =>
          this.gestanteService.addGestanteToCollectionIfMissing<IGestante>(gestantes, this.gestacao?.gestante),
        ),
      )
      .subscribe((gestantes: IGestante[]) => this.gestantesCollection.set(gestantes));
  }
}
