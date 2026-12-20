import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { IBebe } from 'app/entities/bebe/bebe.model';
import { BebeService } from 'app/entities/bebe/service/bebe.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IAspectoDoRecemNascido } from '../aspecto-do-recem-nascido.model';
import { AspectoDoRecemNascidoService } from '../service/aspecto-do-recem-nascido.service';

import { AspectoDoRecemNascidoFormGroup, AspectoDoRecemNascidoFormService } from './aspecto-do-recem-nascido-form.service';

@Component({
  selector: 'jhi-aspecto-do-recem-nascido-update',
  templateUrl: './aspecto-do-recem-nascido-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class AspectoDoRecemNascidoUpdate implements OnInit {
  readonly isSaving = signal(false);
  aspectoDoRecemNascido: IAspectoDoRecemNascido | null = null;

  bebesSharedCollection = signal<IBebe[]>([]);

  protected aspectoDoRecemNascidoService = inject(AspectoDoRecemNascidoService);
  protected aspectoDoRecemNascidoFormService = inject(AspectoDoRecemNascidoFormService);
  protected bebeService = inject(BebeService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: AspectoDoRecemNascidoFormGroup = this.aspectoDoRecemNascidoFormService.createAspectoDoRecemNascidoFormGroup();

  compareBebe = (o1: IBebe | null, o2: IBebe | null): boolean => this.bebeService.compareBebe(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ aspectoDoRecemNascido }) => {
      this.aspectoDoRecemNascido = aspectoDoRecemNascido;
      if (aspectoDoRecemNascido) {
        this.updateForm(aspectoDoRecemNascido);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const aspectoDoRecemNascido = this.aspectoDoRecemNascidoFormService.getAspectoDoRecemNascido(this.editForm);
    if (aspectoDoRecemNascido.id === null) {
      this.subscribeToSaveResponse(this.aspectoDoRecemNascidoService.create(aspectoDoRecemNascido));
    } else {
      this.subscribeToSaveResponse(this.aspectoDoRecemNascidoService.update(aspectoDoRecemNascido));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IAspectoDoRecemNascido | null>): void {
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

  protected updateForm(aspectoDoRecemNascido: IAspectoDoRecemNascido): void {
    this.aspectoDoRecemNascido = aspectoDoRecemNascido;
    this.aspectoDoRecemNascidoFormService.resetForm(this.editForm, aspectoDoRecemNascido);

    this.bebesSharedCollection.update(bebes =>
      this.bebeService.addBebeToCollectionIfMissing<IBebe>(bebes, ...(aspectoDoRecemNascido.bebes ?? [])),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.bebeService
      .query()
      .pipe(map((res: HttpResponse<IBebe[]>) => res.body ?? []))
      .pipe(
        map((bebes: IBebe[]) => this.bebeService.addBebeToCollectionIfMissing<IBebe>(bebes, ...(this.aspectoDoRecemNascido?.bebes ?? []))),
      )
      .subscribe((bebes: IBebe[]) => this.bebesSharedCollection.set(bebes));
  }
}
