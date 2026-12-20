import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { ILocalDeNascimento } from '../local-de-nascimento.model';
import { LocalDeNascimentoService } from '../service/local-de-nascimento.service';

import { LocalDeNascimentoFormGroup, LocalDeNascimentoFormService } from './local-de-nascimento-form.service';

@Component({
  selector: 'jhi-local-de-nascimento-update',
  templateUrl: './local-de-nascimento-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class LocalDeNascimentoUpdate implements OnInit {
  readonly isSaving = signal(false);
  localDeNascimento: ILocalDeNascimento | null = null;

  protected localDeNascimentoService = inject(LocalDeNascimentoService);
  protected localDeNascimentoFormService = inject(LocalDeNascimentoFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: LocalDeNascimentoFormGroup = this.localDeNascimentoFormService.createLocalDeNascimentoFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ localDeNascimento }) => {
      this.localDeNascimento = localDeNascimento;
      if (localDeNascimento) {
        this.updateForm(localDeNascimento);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const localDeNascimento = this.localDeNascimentoFormService.getLocalDeNascimento(this.editForm);
    if (localDeNascimento.id === null) {
      this.subscribeToSaveResponse(this.localDeNascimentoService.create(localDeNascimento));
    } else {
      this.subscribeToSaveResponse(this.localDeNascimentoService.update(localDeNascimento));
    }
  }

  protected subscribeToSaveResponse(result: Observable<ILocalDeNascimento | null>): void {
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

  protected updateForm(localDeNascimento: ILocalDeNascimento): void {
    this.localDeNascimento = localDeNascimento;
    this.localDeNascimentoFormService.resetForm(this.editForm, localDeNascimento);
  }
}
