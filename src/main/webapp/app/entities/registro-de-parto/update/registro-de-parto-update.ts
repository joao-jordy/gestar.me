import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { IBebe } from 'app/entities/bebe/bebe.model';
import { BebeService } from 'app/entities/bebe/service/bebe.service';
import { IDoula } from 'app/entities/doula/doula.model';
import { DoulaService } from 'app/entities/doula/service/doula.service';
import { IHospital } from 'app/entities/hospital/hospital.model';
import { HospitalService } from 'app/entities/hospital/service/hospital.service';
import { ILocalDeNascimento } from 'app/entities/local-de-nascimento/local-de-nascimento.model';
import { IMedico } from 'app/entities/medico/medico.model';
import { MedicoService } from 'app/entities/medico/service/medico.service';
import { IPosicaoDeParto } from 'app/entities/posicao-de-parto/posicao-de-parto.model';
import { PosicaoDePartoService } from 'app/entities/posicao-de-parto/service/posicao-de-parto.service';
import { LocalDeNascimentoService } from 'app/entities/local-de-nascimento/service/local-de-nascimento.service';
import { IIntercorrenciaDoParto } from 'app/entities/intercorrencia-do-parto/intercorrencia-do-parto.model';
import { IntercorrenciaDoPartoService } from 'app/entities/intercorrencia-do-parto/service/intercorrencia-do-parto.service';
import { IIndicacaoDeCesarea } from 'app/entities/indicacao-de-cesarea/indicacao-de-cesarea.model';
import { IndicacaoDeCesareaService } from 'app/entities/indicacao-de-cesarea/service/indicacao-de-cesarea.service';
import { ViaDePartoService } from 'app/entities/via-de-parto/service/via-de-parto.service';
import { IViaDeParto } from 'app/entities/via-de-parto/via-de-parto.model';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IRegistroDeParto } from '../registro-de-parto.model';
import { RegistroDePartoService } from '../service/registro-de-parto.service';

import { RegistroDePartoFormGroup, RegistroDePartoFormService } from './registro-de-parto-form.service';

@Component({
  selector: 'jhi-registro-de-parto-update',
  templateUrl: './registro-de-parto-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class RegistroDePartoUpdate implements OnInit {
  readonly isSaving = signal(false);
  registroDeParto: IRegistroDeParto | null = null;

  viaDePartoDesejadasCollection = signal<IViaDeParto[]>([]);
  viaDePartoRealizadasCollection = signal<IViaDeParto[]>([]);
  bebesCollection = signal<IBebe[]>([]);
  doulasCollection = signal<IDoula[]>([]);
  obstetrasCollection = signal<IMedico[]>([]);
  pediatrasCollection = signal<IMedico[]>([]);
  hospitalsCollection = signal<IHospital[]>([]);
  posicaoDePartosSharedCollection = signal<IPosicaoDeParto[]>([]);
  localDeNascimentosSharedCollection = signal<ILocalDeNascimento[]>([]);
  intercorrenciaDoPartosSharedCollection = signal<IIntercorrenciaDoParto[]>([]);
  indicacaoDeCesareasSharedCollection = signal<IIndicacaoDeCesarea[]>([]);

  protected registroDePartoService = inject(RegistroDePartoService);
  protected registroDePartoFormService = inject(RegistroDePartoFormService);
  protected viaDePartoService = inject(ViaDePartoService);
  protected bebeService = inject(BebeService);
  protected doulaService = inject(DoulaService);
  protected medicoService = inject(MedicoService);
  protected hospitalService = inject(HospitalService);
  protected posicaoDePartoService = inject(PosicaoDePartoService);
  protected localDeNascimentoService = inject(LocalDeNascimentoService);
  protected intercorrenciaDoPartoService = inject(IntercorrenciaDoPartoService);
  protected indicacaoDeCesareaService = inject(IndicacaoDeCesareaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: RegistroDePartoFormGroup = this.registroDePartoFormService.createRegistroDePartoFormGroup();

  compareViaDeParto = (o1: IViaDeParto | null, o2: IViaDeParto | null): boolean => this.viaDePartoService.compareViaDeParto(o1, o2);

  compareBebe = (o1: IBebe | null, o2: IBebe | null): boolean => this.bebeService.compareBebe(o1, o2);

  compareDoula = (o1: IDoula | null, o2: IDoula | null): boolean => this.doulaService.compareDoula(o1, o2);

  compareMedico = (o1: IMedico | null, o2: IMedico | null): boolean => this.medicoService.compareMedico(o1, o2);

  compareHospital = (o1: IHospital | null, o2: IHospital | null): boolean => this.hospitalService.compareHospital(o1, o2);

  comparePosicaoDeParto = (o1: IPosicaoDeParto | null, o2: IPosicaoDeParto | null): boolean =>
    this.posicaoDePartoService.comparePosicaoDeParto(o1, o2);

  compareLocalDeNascimento = (o1: ILocalDeNascimento | null, o2: ILocalDeNascimento | null): boolean =>
    this.localDeNascimentoService.compareLocalDeNascimento(o1, o2);

  compareIntercorrenciaDoParto = (o1: IIntercorrenciaDoParto | null, o2: IIntercorrenciaDoParto | null): boolean =>
    this.intercorrenciaDoPartoService.compareIntercorrenciaDoParto(o1, o2);

  compareIndicacaoDeCesarea = (o1: IIndicacaoDeCesarea | null, o2: IIndicacaoDeCesarea | null): boolean =>
    this.indicacaoDeCesareaService.compareIndicacaoDeCesarea(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ registroDeParto }) => {
      this.registroDeParto = registroDeParto;
      if (registroDeParto) {
        this.updateForm(registroDeParto);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const registroDeParto = this.registroDePartoFormService.getRegistroDeParto(this.editForm);
    if (registroDeParto.id === null) {
      this.subscribeToSaveResponse(this.registroDePartoService.create(registroDeParto));
    } else {
      this.subscribeToSaveResponse(this.registroDePartoService.update(registroDeParto));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IRegistroDeParto | null>): void {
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

  protected updateForm(registroDeParto: IRegistroDeParto): void {
    this.registroDeParto = registroDeParto;
    this.registroDePartoFormService.resetForm(this.editForm, registroDeParto);

    this.viaDePartoDesejadasCollection.set(
      this.viaDePartoService.addViaDePartoToCollectionIfMissing<IViaDeParto>(
        this.viaDePartoDesejadasCollection(),
        registroDeParto.viaDePartoDesejada,
      ),
    );
    this.viaDePartoRealizadasCollection.set(
      this.viaDePartoService.addViaDePartoToCollectionIfMissing<IViaDeParto>(
        this.viaDePartoRealizadasCollection(),
        registroDeParto.viaDePartoRealizada,
      ),
    );
    this.bebesCollection.set(this.bebeService.addBebeToCollectionIfMissing<IBebe>(this.bebesCollection(), registroDeParto.bebe));
    this.doulasCollection.set(this.doulaService.addDoulaToCollectionIfMissing<IDoula>(this.doulasCollection(), registroDeParto.doula));
    this.obstetrasCollection.set(
      this.medicoService.addMedicoToCollectionIfMissing<IMedico>(this.obstetrasCollection(), registroDeParto.obstetra),
    );
    this.pediatrasCollection.set(
      this.medicoService.addMedicoToCollectionIfMissing<IMedico>(this.pediatrasCollection(), registroDeParto.pediatra),
    );
    this.hospitalsCollection.set(
      this.hospitalService.addHospitalToCollectionIfMissing<IHospital>(this.hospitalsCollection(), registroDeParto.hospital),
    );
    this.posicaoDePartosSharedCollection.update(posicaoDePartos =>
      this.posicaoDePartoService.addPosicaoDePartoToCollectionIfMissing<IPosicaoDeParto>(posicaoDePartos, registroDeParto.posicaoDeParto),
    );
    this.localDeNascimentosSharedCollection.update(localDeNascimentos =>
      this.localDeNascimentoService.addLocalDeNascimentoToCollectionIfMissing<ILocalDeNascimento>(
        localDeNascimentos,
        registroDeParto.localDeNascimento,
      ),
    );
    this.intercorrenciaDoPartosSharedCollection.update(intercorrenciaDoPartos =>
      this.intercorrenciaDoPartoService.addIntercorrenciaDoPartoToCollectionIfMissing<IIntercorrenciaDoParto>(
        intercorrenciaDoPartos,
        ...(registroDeParto.intercorrenciaDoPartos ?? []),
      ),
    );
    this.indicacaoDeCesareasSharedCollection.update(indicacaoDeCesareas =>
      this.indicacaoDeCesareaService.addIndicacaoDeCesareaToCollectionIfMissing<IIndicacaoDeCesarea>(
        indicacaoDeCesareas,
        ...(registroDeParto.indicacaoDeCesareas ?? []),
      ),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.viaDePartoService
      .query({ filter: 'viadepartodesejada-is-null' })
      .pipe(map((res: HttpResponse<IViaDeParto[]>) => res.body ?? []))
      .pipe(
        map((viaDePartos: IViaDeParto[]) =>
          this.viaDePartoService.addViaDePartoToCollectionIfMissing<IViaDeParto>(viaDePartos, this.registroDeParto?.viaDePartoDesejada),
        ),
      )
      .subscribe((viaDePartos: IViaDeParto[]) => this.viaDePartoDesejadasCollection.set(viaDePartos));

    this.viaDePartoService
      .query({ filter: 'viadepartorealizada-is-null' })
      .pipe(map((res: HttpResponse<IViaDeParto[]>) => res.body ?? []))
      .pipe(
        map((viaDePartos: IViaDeParto[]) =>
          this.viaDePartoService.addViaDePartoToCollectionIfMissing<IViaDeParto>(viaDePartos, this.registroDeParto?.viaDePartoRealizada),
        ),
      )
      .subscribe((viaDePartos: IViaDeParto[]) => this.viaDePartoRealizadasCollection.set(viaDePartos));

    this.bebeService
      .query({ filter: 'registrodeparto-is-null' })
      .pipe(map((res: HttpResponse<IBebe[]>) => res.body ?? []))
      .pipe(map((bebes: IBebe[]) => this.bebeService.addBebeToCollectionIfMissing<IBebe>(bebes, this.registroDeParto?.bebe)))
      .subscribe((bebes: IBebe[]) => this.bebesCollection.set(bebes));

    this.doulaService
      .query({ filter: 'registrodeparto-is-null' })
      .pipe(map((res: HttpResponse<IDoula[]>) => res.body ?? []))
      .pipe(map((doulas: IDoula[]) => this.doulaService.addDoulaToCollectionIfMissing<IDoula>(doulas, this.registroDeParto?.doula)))
      .subscribe((doulas: IDoula[]) => this.doulasCollection.set(doulas));

    this.medicoService
      .query({ filter: 'obstetra-is-null' })
      .pipe(map((res: HttpResponse<IMedico[]>) => res.body ?? []))
      .pipe(
        map((medicos: IMedico[]) => this.medicoService.addMedicoToCollectionIfMissing<IMedico>(medicos, this.registroDeParto?.obstetra)),
      )
      .subscribe((medicos: IMedico[]) => this.obstetrasCollection.set(medicos));

    this.medicoService
      .query({ filter: 'pediatra-is-null' })
      .pipe(map((res: HttpResponse<IMedico[]>) => res.body ?? []))
      .pipe(
        map((medicos: IMedico[]) => this.medicoService.addMedicoToCollectionIfMissing<IMedico>(medicos, this.registroDeParto?.pediatra)),
      )
      .subscribe((medicos: IMedico[]) => this.pediatrasCollection.set(medicos));

    this.hospitalService
      .query({ filter: 'registrodeparto-is-null' })
      .pipe(map((res: HttpResponse<IHospital[]>) => res.body ?? []))
      .pipe(
        map((hospitals: IHospital[]) =>
          this.hospitalService.addHospitalToCollectionIfMissing<IHospital>(hospitals, this.registroDeParto?.hospital),
        ),
      )
      .subscribe((hospitals: IHospital[]) => this.hospitalsCollection.set(hospitals));

    this.posicaoDePartoService
      .query()
      .pipe(map((res: HttpResponse<IPosicaoDeParto[]>) => res.body ?? []))
      .pipe(
        map((posicaoDePartos: IPosicaoDeParto[]) =>
          this.posicaoDePartoService.addPosicaoDePartoToCollectionIfMissing<IPosicaoDeParto>(
            posicaoDePartos,
            this.registroDeParto?.posicaoDeParto,
          ),
        ),
      )
      .subscribe((posicaoDePartos: IPosicaoDeParto[]) => this.posicaoDePartosSharedCollection.set(posicaoDePartos));

    this.localDeNascimentoService
      .query()
      .pipe(map((res: HttpResponse<ILocalDeNascimento[]>) => res.body ?? []))
      .pipe(
        map((localDeNascimentos: ILocalDeNascimento[]) =>
          this.localDeNascimentoService.addLocalDeNascimentoToCollectionIfMissing<ILocalDeNascimento>(
            localDeNascimentos,
            this.registroDeParto?.localDeNascimento,
          ),
        ),
      )
      .subscribe((localDeNascimentos: ILocalDeNascimento[]) => this.localDeNascimentosSharedCollection.set(localDeNascimentos));

    this.intercorrenciaDoPartoService
      .query()
      .pipe(map((res: HttpResponse<IIntercorrenciaDoParto[]>) => res.body ?? []))
      .pipe(
        map((intercorrenciaDoPartos: IIntercorrenciaDoParto[]) =>
          this.intercorrenciaDoPartoService.addIntercorrenciaDoPartoToCollectionIfMissing<IIntercorrenciaDoParto>(
            intercorrenciaDoPartos,
            ...(this.registroDeParto?.intercorrenciaDoPartos ?? []),
          ),
        ),
      )
      .subscribe((intercorrenciaDoPartos: IIntercorrenciaDoParto[]) =>
        this.intercorrenciaDoPartosSharedCollection.set(intercorrenciaDoPartos),
      );

    this.indicacaoDeCesareaService
      .query()
      .pipe(map((res: HttpResponse<IIndicacaoDeCesarea[]>) => res.body ?? []))
      .pipe(
        map((indicacaoDeCesareas: IIndicacaoDeCesarea[]) =>
          this.indicacaoDeCesareaService.addIndicacaoDeCesareaToCollectionIfMissing<IIndicacaoDeCesarea>(
            indicacaoDeCesareas,
            ...(this.registroDeParto?.indicacaoDeCesareas ?? []),
          ),
        ),
      )
      .subscribe((indicacaoDeCesareas: IIndicacaoDeCesarea[]) => this.indicacaoDeCesareasSharedCollection.set(indicacaoDeCesareas));
  }
}
