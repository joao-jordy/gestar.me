import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { IAntecedenteDeSaude } from 'app/entities/antecedente-de-saude/antecedente-de-saude.model';
import { AntecedenteDeSaudeService } from 'app/entities/antecedente-de-saude/service/antecedente-de-saude.service';
import { IGestacao } from 'app/entities/gestacao/gestacao.model';
import { GestacaoService } from 'app/entities/gestacao/service/gestacao.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IAvaliacaoDaGestacao } from '../avaliacao-da-gestacao.model';
import { AvaliacaoDaGestacaoService } from '../service/avaliacao-da-gestacao.service';

import { AvaliacaoDaGestacaoFormGroup, AvaliacaoDaGestacaoFormService } from './avaliacao-da-gestacao-form.service';

@Component({
  selector: 'jhi-avaliacao-da-gestacao-update',
  templateUrl: './avaliacao-da-gestacao-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class AvaliacaoDaGestacaoUpdate implements OnInit {
  readonly isSaving = signal(false);
  avaliacaoDaGestacao: IAvaliacaoDaGestacao | null = null;

  gestacaosCollection = signal<IGestacao[]>([]);
  antecedenteDeSaudesSharedCollection = signal<IAntecedenteDeSaude[]>([]);

  protected avaliacaoDaGestacaoService = inject(AvaliacaoDaGestacaoService);
  protected avaliacaoDaGestacaoFormService = inject(AvaliacaoDaGestacaoFormService);
  protected gestacaoService = inject(GestacaoService);
  protected antecedenteDeSaudeService = inject(AntecedenteDeSaudeService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: AvaliacaoDaGestacaoFormGroup = this.avaliacaoDaGestacaoFormService.createAvaliacaoDaGestacaoFormGroup();

  compareGestacao = (o1: IGestacao | null, o2: IGestacao | null): boolean => this.gestacaoService.compareGestacao(o1, o2);

  compareAntecedenteDeSaude = (o1: IAntecedenteDeSaude | null, o2: IAntecedenteDeSaude | null): boolean =>
    this.antecedenteDeSaudeService.compareAntecedenteDeSaude(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ avaliacaoDaGestacao }) => {
      this.avaliacaoDaGestacao = avaliacaoDaGestacao;
      if (avaliacaoDaGestacao) {
        this.updateForm(avaliacaoDaGestacao);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const avaliacaoDaGestacao = this.avaliacaoDaGestacaoFormService.getAvaliacaoDaGestacao(this.editForm);
    if (avaliacaoDaGestacao.id === null) {
      this.subscribeToSaveResponse(this.avaliacaoDaGestacaoService.create(avaliacaoDaGestacao));
    } else {
      this.subscribeToSaveResponse(this.avaliacaoDaGestacaoService.update(avaliacaoDaGestacao));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IAvaliacaoDaGestacao | null>): void {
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

  protected updateForm(avaliacaoDaGestacao: IAvaliacaoDaGestacao): void {
    this.avaliacaoDaGestacao = avaliacaoDaGestacao;
    this.avaliacaoDaGestacaoFormService.resetForm(this.editForm, avaliacaoDaGestacao);

    this.gestacaosCollection.set(
      this.gestacaoService.addGestacaoToCollectionIfMissing<IGestacao>(this.gestacaosCollection(), avaliacaoDaGestacao.gestacao),
    );
    this.antecedenteDeSaudesSharedCollection.update(antecedenteDeSaudes =>
      this.antecedenteDeSaudeService.addAntecedenteDeSaudeToCollectionIfMissing<IAntecedenteDeSaude>(
        antecedenteDeSaudes,
        ...(avaliacaoDaGestacao.antecedenteDeSaudes ?? []),
      ),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.gestacaoService
      .query({ filter: 'avaliacaodagestacao-is-null' })
      .pipe(map((res: HttpResponse<IGestacao[]>) => res.body ?? []))
      .pipe(
        map((gestacaos: IGestacao[]) =>
          this.gestacaoService.addGestacaoToCollectionIfMissing<IGestacao>(gestacaos, this.avaliacaoDaGestacao?.gestacao),
        ),
      )
      .subscribe((gestacaos: IGestacao[]) => this.gestacaosCollection.set(gestacaos));

    this.antecedenteDeSaudeService
      .query()
      .pipe(map((res: HttpResponse<IAntecedenteDeSaude[]>) => res.body ?? []))
      .pipe(
        map((antecedenteDeSaudes: IAntecedenteDeSaude[]) =>
          this.antecedenteDeSaudeService.addAntecedenteDeSaudeToCollectionIfMissing<IAntecedenteDeSaude>(
            antecedenteDeSaudes,
            ...(this.avaliacaoDaGestacao?.antecedenteDeSaudes ?? []),
          ),
        ),
      )
      .subscribe((antecedenteDeSaudes: IAntecedenteDeSaude[]) => this.antecedenteDeSaudesSharedCollection.set(antecedenteDeSaudes));
  }
}
