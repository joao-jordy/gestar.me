import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { IAvaliacaoDaGestacao } from 'app/entities/avaliacao-da-gestacao/avaliacao-da-gestacao.model';
import { AvaliacaoDaGestacaoService } from 'app/entities/avaliacao-da-gestacao/service/avaliacao-da-gestacao.service';
import { IGrauDeParentesco } from 'app/entities/grau-de-parentesco/grau-de-parentesco.model';
import { GrauDeParentescoService } from 'app/entities/grau-de-parentesco/service/grau-de-parentesco.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IAntecedenteDeSaude } from '../antecedente-de-saude.model';
import { AntecedenteDeSaudeService } from '../service/antecedente-de-saude.service';

import { AntecedenteDeSaudeFormGroup, AntecedenteDeSaudeFormService } from './antecedente-de-saude-form.service';

@Component({
  selector: 'jhi-antecedente-de-saude-update',
  templateUrl: './antecedente-de-saude-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class AntecedenteDeSaudeUpdate implements OnInit {
  readonly isSaving = signal(false);
  antecedenteDeSaude: IAntecedenteDeSaude | null = null;

  grauDeParentescosSharedCollection = signal<IGrauDeParentesco[]>([]);
  avaliacaoDaGestacaosSharedCollection = signal<IAvaliacaoDaGestacao[]>([]);

  protected antecedenteDeSaudeService = inject(AntecedenteDeSaudeService);
  protected antecedenteDeSaudeFormService = inject(AntecedenteDeSaudeFormService);
  protected grauDeParentescoService = inject(GrauDeParentescoService);
  protected avaliacaoDaGestacaoService = inject(AvaliacaoDaGestacaoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: AntecedenteDeSaudeFormGroup = this.antecedenteDeSaudeFormService.createAntecedenteDeSaudeFormGroup();

  compareGrauDeParentesco = (o1: IGrauDeParentesco | null, o2: IGrauDeParentesco | null): boolean =>
    this.grauDeParentescoService.compareGrauDeParentesco(o1, o2);

  compareAvaliacaoDaGestacao = (o1: IAvaliacaoDaGestacao | null, o2: IAvaliacaoDaGestacao | null): boolean =>
    this.avaliacaoDaGestacaoService.compareAvaliacaoDaGestacao(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ antecedenteDeSaude }) => {
      this.antecedenteDeSaude = antecedenteDeSaude;
      if (antecedenteDeSaude) {
        this.updateForm(antecedenteDeSaude);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const antecedenteDeSaude = this.antecedenteDeSaudeFormService.getAntecedenteDeSaude(this.editForm);
    if (antecedenteDeSaude.id === null) {
      this.subscribeToSaveResponse(this.antecedenteDeSaudeService.create(antecedenteDeSaude));
    } else {
      this.subscribeToSaveResponse(this.antecedenteDeSaudeService.update(antecedenteDeSaude));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IAntecedenteDeSaude | null>): void {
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

  protected updateForm(antecedenteDeSaude: IAntecedenteDeSaude): void {
    this.antecedenteDeSaude = antecedenteDeSaude;
    this.antecedenteDeSaudeFormService.resetForm(this.editForm, antecedenteDeSaude);

    this.grauDeParentescosSharedCollection.update(grauDeParentescos =>
      this.grauDeParentescoService.addGrauDeParentescoToCollectionIfMissing<IGrauDeParentesco>(
        grauDeParentescos,
        antecedenteDeSaude.grauDeParentesco,
      ),
    );
    this.avaliacaoDaGestacaosSharedCollection.update(avaliacaoDaGestacaos =>
      this.avaliacaoDaGestacaoService.addAvaliacaoDaGestacaoToCollectionIfMissing<IAvaliacaoDaGestacao>(
        avaliacaoDaGestacaos,
        ...(antecedenteDeSaude.avaliacaoDaGestacaos ?? []),
      ),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.grauDeParentescoService
      .query()
      .pipe(map((res: HttpResponse<IGrauDeParentesco[]>) => res.body ?? []))
      .pipe(
        map((grauDeParentescos: IGrauDeParentesco[]) =>
          this.grauDeParentescoService.addGrauDeParentescoToCollectionIfMissing<IGrauDeParentesco>(
            grauDeParentescos,
            this.antecedenteDeSaude?.grauDeParentesco,
          ),
        ),
      )
      .subscribe((grauDeParentescos: IGrauDeParentesco[]) => this.grauDeParentescosSharedCollection.set(grauDeParentescos));

    this.avaliacaoDaGestacaoService
      .query()
      .pipe(map((res: HttpResponse<IAvaliacaoDaGestacao[]>) => res.body ?? []))
      .pipe(
        map((avaliacaoDaGestacaos: IAvaliacaoDaGestacao[]) =>
          this.avaliacaoDaGestacaoService.addAvaliacaoDaGestacaoToCollectionIfMissing<IAvaliacaoDaGestacao>(
            avaliacaoDaGestacaos,
            ...(this.antecedenteDeSaude?.avaliacaoDaGestacaos ?? []),
          ),
        ),
      )
      .subscribe((avaliacaoDaGestacaos: IAvaliacaoDaGestacao[]) => this.avaliacaoDaGestacaosSharedCollection.set(avaliacaoDaGestacaos));
  }
}
