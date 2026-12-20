import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { IAspectoDoRecemNascido } from 'app/entities/aspecto-do-recem-nascido/aspecto-do-recem-nascido.model';
import { AspectoDoRecemNascidoService } from 'app/entities/aspecto-do-recem-nascido/service/aspecto-do-recem-nascido.service';
import { IGestacao } from 'app/entities/gestacao/gestacao.model';
import { GestacaoService } from 'app/entities/gestacao/service/gestacao.service';
import { IGestante } from 'app/entities/gestante/gestante.model';
import { GestanteService } from 'app/entities/gestante/service/gestante.service';
import { ITipoSanguineo } from 'app/entities/tipo-sanguineo/tipo-sanguineo.model';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';

import { IBebe } from '../bebe.model';
import { BebeService } from '../service/bebe.service';

import { BebeFormGroup, BebeFormService } from './bebe-form.service';
import { TipoSanguineoService } from 'app/entities/tipo-sanguineo/service/tipo-sanguineo.service';
import { ISexo } from 'app/entities/sexo/sexo.model';
import { SexoService } from 'app/entities/sexo/service/sexo.service';

@Component({
  selector: 'jhi-bebe-update',
  templateUrl: './bebe-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class BebeUpdate implements OnInit {
  readonly isSaving = signal(false);
  bebe: IBebe | null = null;

  gestantesCollection = signal<IGestante[]>([]);
  gestacaosCollection = signal<IGestacao[]>([]);
  tipoSanguineosSharedCollection = signal<ITipoSanguineo[]>([]);
  sexosSharedCollection = signal<ISexo[]>([]);
  aspectoDoRecemNascidosSharedCollection = signal<IAspectoDoRecemNascido[]>([]);

  protected bebeService = inject(BebeService);
  protected bebeFormService = inject(BebeFormService);
  protected gestanteService = inject(GestanteService);
  protected gestacaoService = inject(GestacaoService);
  protected tipoSanguineoService = inject(TipoSanguineoService);
  protected sexoService = inject(SexoService);
  protected aspectoDoRecemNascidoService = inject(AspectoDoRecemNascidoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: BebeFormGroup = this.bebeFormService.createBebeFormGroup();

  compareGestante = (o1: IGestante | null, o2: IGestante | null): boolean => this.gestanteService.compareGestante(o1, o2);

  compareGestacao = (o1: IGestacao | null, o2: IGestacao | null): boolean => this.gestacaoService.compareGestacao(o1, o2);

  compareTipoSanguineo = (o1: ITipoSanguineo | null, o2: ITipoSanguineo | null): boolean =>
    this.tipoSanguineoService.compareTipoSanguineo(o1, o2);

  compareSexo = (o1: ISexo | null, o2: ISexo | null): boolean => this.sexoService.compareSexo(o1, o2);

  compareAspectoDoRecemNascido = (o1: IAspectoDoRecemNascido | null, o2: IAspectoDoRecemNascido | null): boolean =>
    this.aspectoDoRecemNascidoService.compareAspectoDoRecemNascido(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ bebe }) => {
      this.bebe = bebe;
      if (bebe) {
        this.updateForm(bebe);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const bebe = this.bebeFormService.getBebe(this.editForm);
    if (bebe.id === null) {
      this.subscribeToSaveResponse(this.bebeService.create(bebe));
    } else {
      this.subscribeToSaveResponse(this.bebeService.update(bebe));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IBebe | null>): void {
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

  protected updateForm(bebe: IBebe): void {
    this.bebe = bebe;
    this.bebeFormService.resetForm(this.editForm, bebe);

    this.gestantesCollection.set(
      this.gestanteService.addGestanteToCollectionIfMissing<IGestante>(this.gestantesCollection(), bebe.gestante),
    );
    this.gestacaosCollection.set(
      this.gestacaoService.addGestacaoToCollectionIfMissing<IGestacao>(this.gestacaosCollection(), bebe.gestacao),
    );
    this.tipoSanguineosSharedCollection.update(tipoSanguineos =>
      this.tipoSanguineoService.addTipoSanguineoToCollectionIfMissing<ITipoSanguineo>(tipoSanguineos, bebe.tipoSanguineo),
    );
    this.sexosSharedCollection.update(sexos => this.sexoService.addSexoToCollectionIfMissing<ISexo>(sexos, bebe.sexo));
    this.aspectoDoRecemNascidosSharedCollection.update(aspectoDoRecemNascidos =>
      this.aspectoDoRecemNascidoService.addAspectoDoRecemNascidoToCollectionIfMissing<IAspectoDoRecemNascido>(
        aspectoDoRecemNascidos,
        ...(bebe.aspectoDoRecemNascidos ?? []),
      ),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.gestanteService
      .query({ filter: 'bebe-is-null' })
      .pipe(map((res: HttpResponse<IGestante[]>) => res.body ?? []))
      .pipe(
        map((gestantes: IGestante[]) => this.gestanteService.addGestanteToCollectionIfMissing<IGestante>(gestantes, this.bebe?.gestante)),
      )
      .subscribe((gestantes: IGestante[]) => this.gestantesCollection.set(gestantes));

    this.gestacaoService
      .query({ filter: 'bebe-is-null' })
      .pipe(map((res: HttpResponse<IGestacao[]>) => res.body ?? []))
      .pipe(
        map((gestacaos: IGestacao[]) => this.gestacaoService.addGestacaoToCollectionIfMissing<IGestacao>(gestacaos, this.bebe?.gestacao)),
      )
      .subscribe((gestacaos: IGestacao[]) => this.gestacaosCollection.set(gestacaos));

    this.tipoSanguineoService
      .query()
      .pipe(map((res: HttpResponse<ITipoSanguineo[]>) => res.body ?? []))
      .pipe(
        map((tipoSanguineos: ITipoSanguineo[]) =>
          this.tipoSanguineoService.addTipoSanguineoToCollectionIfMissing<ITipoSanguineo>(tipoSanguineos, this.bebe?.tipoSanguineo),
        ),
      )
      .subscribe((tipoSanguineos: ITipoSanguineo[]) => this.tipoSanguineosSharedCollection.set(tipoSanguineos));

    this.sexoService
      .query()
      .pipe(map((res: HttpResponse<ISexo[]>) => res.body ?? []))
      .pipe(map((sexos: ISexo[]) => this.sexoService.addSexoToCollectionIfMissing<ISexo>(sexos, this.bebe?.sexo)))
      .subscribe((sexos: ISexo[]) => this.sexosSharedCollection.set(sexos));

    this.aspectoDoRecemNascidoService
      .query()
      .pipe(map((res: HttpResponse<IAspectoDoRecemNascido[]>) => res.body ?? []))
      .pipe(
        map((aspectoDoRecemNascidos: IAspectoDoRecemNascido[]) =>
          this.aspectoDoRecemNascidoService.addAspectoDoRecemNascidoToCollectionIfMissing<IAspectoDoRecemNascido>(
            aspectoDoRecemNascidos,
            ...(this.bebe?.aspectoDoRecemNascidos ?? []),
          ),
        ),
      )
      .subscribe((aspectoDoRecemNascidos: IAspectoDoRecemNascido[]) =>
        this.aspectoDoRecemNascidosSharedCollection.set(aspectoDoRecemNascidos),
      );
  }
}
