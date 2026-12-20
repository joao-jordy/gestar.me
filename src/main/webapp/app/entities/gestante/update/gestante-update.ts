import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { IEstadoCivil } from 'app/entities/estado-civil/estado-civil.model';
import { EstadoCivilService } from 'app/entities/estado-civil/service/estado-civil.service';
import { INivelDeEscolaridade } from 'app/entities/nivel-de-escolaridade/nivel-de-escolaridade.model';
import { NivelDeEscolaridadeService } from 'app/entities/nivel-de-escolaridade/service/nivel-de-escolaridade.service';
import { IOcupacao } from 'app/entities/ocupacao/ocupacao.model';
import { OcupacaoService } from 'app/entities/ocupacao/service/ocupacao.service';
import { IProfissao } from 'app/entities/profissao/profissao.model';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';

import { IGestante } from '../gestante.model';
import { GestanteService } from '../service/gestante.service';

import { GestanteFormGroup, GestanteFormService } from './gestante-form.service';
import { ProfissaoService } from 'app/entities/profissao/service/profissao.service';
import { IPlanoDeSaude } from 'app/entities/plano-de-saude/plano-de-saude.model';
import { PlanoDeSaudeService } from 'app/entities/plano-de-saude/service/plano-de-saude.service';
import { ITipoSanguineo } from 'app/entities/tipo-sanguineo/tipo-sanguineo.model';
import { TipoSanguineoService } from 'app/entities/tipo-sanguineo/service/tipo-sanguineo.service';
import { IUnidadeFederativa } from 'app/entities/unidade-federativa/unidade-federativa.model';
import { UnidadeFederativaService } from 'app/entities/unidade-federativa/service/unidade-federativa.service';

@Component({
  selector: 'jhi-gestante-update',
  templateUrl: './gestante-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class GestanteUpdate implements OnInit {
  readonly isSaving = signal(false);
  gestante: IGestante | null = null;

  profissaosSharedCollection = signal<IProfissao[]>([]);
  ocupacaosSharedCollection = signal<IOcupacao[]>([]);
  nivelDeEscolaridadesSharedCollection = signal<INivelDeEscolaridade[]>([]);
  planoDeSaudesSharedCollection = signal<IPlanoDeSaude[]>([]);
  tipoSanguineosSharedCollection = signal<ITipoSanguineo[]>([]);
  estadoCivilsSharedCollection = signal<IEstadoCivil[]>([]);
  unidadeFederativasSharedCollection = signal<IUnidadeFederativa[]>([]);

  protected gestanteService = inject(GestanteService);
  protected gestanteFormService = inject(GestanteFormService);
  protected profissaoService = inject(ProfissaoService);
  protected ocupacaoService = inject(OcupacaoService);
  protected nivelDeEscolaridadeService = inject(NivelDeEscolaridadeService);
  protected planoDeSaudeService = inject(PlanoDeSaudeService);
  protected tipoSanguineoService = inject(TipoSanguineoService);
  protected estadoCivilService = inject(EstadoCivilService);
  protected unidadeFederativaService = inject(UnidadeFederativaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: GestanteFormGroup = this.gestanteFormService.createGestanteFormGroup();

  compareProfissao = (o1: IProfissao | null, o2: IProfissao | null): boolean => this.profissaoService.compareProfissao(o1, o2);

  compareOcupacao = (o1: IOcupacao | null, o2: IOcupacao | null): boolean => this.ocupacaoService.compareOcupacao(o1, o2);

  compareNivelDeEscolaridade = (o1: INivelDeEscolaridade | null, o2: INivelDeEscolaridade | null): boolean =>
    this.nivelDeEscolaridadeService.compareNivelDeEscolaridade(o1, o2);

  comparePlanoDeSaude = (o1: IPlanoDeSaude | null, o2: IPlanoDeSaude | null): boolean =>
    this.planoDeSaudeService.comparePlanoDeSaude(o1, o2);

  compareTipoSanguineo = (o1: ITipoSanguineo | null, o2: ITipoSanguineo | null): boolean =>
    this.tipoSanguineoService.compareTipoSanguineo(o1, o2);

  compareEstadoCivil = (o1: IEstadoCivil | null, o2: IEstadoCivil | null): boolean => this.estadoCivilService.compareEstadoCivil(o1, o2);

  compareUnidadeFederativa = (o1: IUnidadeFederativa | null, o2: IUnidadeFederativa | null): boolean =>
    this.unidadeFederativaService.compareUnidadeFederativa(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ gestante }) => {
      this.gestante = gestante;
      if (gestante) {
        this.updateForm(gestante);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const gestante = this.gestanteFormService.getGestante(this.editForm);
    if (gestante.id === null) {
      this.subscribeToSaveResponse(this.gestanteService.create(gestante));
    } else {
      this.subscribeToSaveResponse(this.gestanteService.update(gestante));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IGestante | null>): void {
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

  protected updateForm(gestante: IGestante): void {
    this.gestante = gestante;
    this.gestanteFormService.resetForm(this.editForm, gestante);

    this.profissaosSharedCollection.update(profissaos =>
      this.profissaoService.addProfissaoToCollectionIfMissing<IProfissao>(profissaos, gestante.profissao),
    );
    this.ocupacaosSharedCollection.update(ocupacaos =>
      this.ocupacaoService.addOcupacaoToCollectionIfMissing<IOcupacao>(ocupacaos, gestante.ocupacao),
    );
    this.nivelDeEscolaridadesSharedCollection.update(nivelDeEscolaridades =>
      this.nivelDeEscolaridadeService.addNivelDeEscolaridadeToCollectionIfMissing<INivelDeEscolaridade>(
        nivelDeEscolaridades,
        gestante.nivelDeEscolaridade,
      ),
    );
    this.planoDeSaudesSharedCollection.update(planoDeSaudes =>
      this.planoDeSaudeService.addPlanoDeSaudeToCollectionIfMissing<IPlanoDeSaude>(planoDeSaudes, gestante.planoDeSaude),
    );
    this.tipoSanguineosSharedCollection.update(tipoSanguineos =>
      this.tipoSanguineoService.addTipoSanguineoToCollectionIfMissing<ITipoSanguineo>(tipoSanguineos, gestante.tipoSanguineo),
    );
    this.estadoCivilsSharedCollection.update(estadoCivils =>
      this.estadoCivilService.addEstadoCivilToCollectionIfMissing<IEstadoCivil>(estadoCivils, gestante.estadoCivil),
    );
    this.unidadeFederativasSharedCollection.update(unidadeFederativas =>
      this.unidadeFederativaService.addUnidadeFederativaToCollectionIfMissing<IUnidadeFederativa>(
        unidadeFederativas,
        gestante.unidadeFederativa,
      ),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.profissaoService
      .query()
      .pipe(map((res: HttpResponse<IProfissao[]>) => res.body ?? []))
      .pipe(
        map((profissaos: IProfissao[]) =>
          this.profissaoService.addProfissaoToCollectionIfMissing<IProfissao>(profissaos, this.gestante?.profissao),
        ),
      )
      .subscribe((profissaos: IProfissao[]) => this.profissaosSharedCollection.set(profissaos));

    this.ocupacaoService
      .query()
      .pipe(map((res: HttpResponse<IOcupacao[]>) => res.body ?? []))
      .pipe(
        map((ocupacaos: IOcupacao[]) =>
          this.ocupacaoService.addOcupacaoToCollectionIfMissing<IOcupacao>(ocupacaos, this.gestante?.ocupacao),
        ),
      )
      .subscribe((ocupacaos: IOcupacao[]) => this.ocupacaosSharedCollection.set(ocupacaos));

    this.nivelDeEscolaridadeService
      .query()
      .pipe(map((res: HttpResponse<INivelDeEscolaridade[]>) => res.body ?? []))
      .pipe(
        map((nivelDeEscolaridades: INivelDeEscolaridade[]) =>
          this.nivelDeEscolaridadeService.addNivelDeEscolaridadeToCollectionIfMissing<INivelDeEscolaridade>(
            nivelDeEscolaridades,
            this.gestante?.nivelDeEscolaridade,
          ),
        ),
      )
      .subscribe((nivelDeEscolaridades: INivelDeEscolaridade[]) => this.nivelDeEscolaridadesSharedCollection.set(nivelDeEscolaridades));

    this.planoDeSaudeService
      .query()
      .pipe(map((res: HttpResponse<IPlanoDeSaude[]>) => res.body ?? []))
      .pipe(
        map((planoDeSaudes: IPlanoDeSaude[]) =>
          this.planoDeSaudeService.addPlanoDeSaudeToCollectionIfMissing<IPlanoDeSaude>(planoDeSaudes, this.gestante?.planoDeSaude),
        ),
      )
      .subscribe((planoDeSaudes: IPlanoDeSaude[]) => this.planoDeSaudesSharedCollection.set(planoDeSaudes));

    this.tipoSanguineoService
      .query()
      .pipe(map((res: HttpResponse<ITipoSanguineo[]>) => res.body ?? []))
      .pipe(
        map((tipoSanguineos: ITipoSanguineo[]) =>
          this.tipoSanguineoService.addTipoSanguineoToCollectionIfMissing<ITipoSanguineo>(tipoSanguineos, this.gestante?.tipoSanguineo),
        ),
      )
      .subscribe((tipoSanguineos: ITipoSanguineo[]) => this.tipoSanguineosSharedCollection.set(tipoSanguineos));

    this.estadoCivilService
      .query()
      .pipe(map((res: HttpResponse<IEstadoCivil[]>) => res.body ?? []))
      .pipe(
        map((estadoCivils: IEstadoCivil[]) =>
          this.estadoCivilService.addEstadoCivilToCollectionIfMissing<IEstadoCivil>(estadoCivils, this.gestante?.estadoCivil),
        ),
      )
      .subscribe((estadoCivils: IEstadoCivil[]) => this.estadoCivilsSharedCollection.set(estadoCivils));

    this.unidadeFederativaService
      .query()
      .pipe(map((res: HttpResponse<IUnidadeFederativa[]>) => res.body ?? []))
      .pipe(
        map((unidadeFederativas: IUnidadeFederativa[]) =>
          this.unidadeFederativaService.addUnidadeFederativaToCollectionIfMissing<IUnidadeFederativa>(
            unidadeFederativas,
            this.gestante?.unidadeFederativa,
          ),
        ),
      )
      .subscribe((unidadeFederativas: IUnidadeFederativa[]) => this.unidadeFederativasSharedCollection.set(unidadeFederativas));
  }
}
