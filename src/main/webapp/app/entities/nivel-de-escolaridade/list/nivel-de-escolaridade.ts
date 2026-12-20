import { Component, effect, inject, signal, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Data, ParamMap, Router, RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';
import { combineLatest, filter, map, tap } from 'rxjs';

import { DEFAULT_SORT_DATA, ITEM_DELETED_EVENT, SORT } from 'app/config';
import { Alert, AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { SortByDirective, SortDirective, SortService, type SortState, sortStateSignal } from 'app/shared/sort';
import { NivelDeEscolaridadeDeleteDialog } from '../delete/nivel-de-escolaridade-delete-dialog';
import { INivelDeEscolaridade } from '../nivel-de-escolaridade.model';
import { NivelDeEscolaridadeService } from '../service/nivel-de-escolaridade.service';

@Component({
  selector: 'jhi-nivel-de-escolaridade',
  templateUrl: './nivel-de-escolaridade.html',
  imports: [RouterLink, FontAwesomeModule, AlertError, Alert, SortDirective, SortByDirective, TranslateDirective],
})
export class NivelDeEscolaridade {
  readonly nivelDeEscolaridades = signal<INivelDeEscolaridade[]>([]);

  sortState = sortStateSignal({});

  readonly router = inject(Router);
  protected readonly nivelDeEscolaridadeService = inject(NivelDeEscolaridadeService);
  // eslint-disable-next-line @typescript-eslint/member-ordering
  readonly isLoading = this.nivelDeEscolaridadeService.nivelDeEscolaridadesResource.isLoading;
  protected readonly activatedRoute = inject(ActivatedRoute);
  protected readonly activatedRouteState = toSignal(
    combineLatest([this.activatedRoute.queryParamMap, this.activatedRoute.data]).pipe(
      map(([queryParamMap, data]) => ({ queryParamMap, data })),
    ),
    { initialValue: { queryParamMap: this.activatedRoute.snapshot.queryParamMap, data: this.activatedRoute.snapshot.data } },
  );
  protected readonly sortService = inject(SortService);
  protected modalService = inject(NgbModal);

  constructor() {
    effect(() => {
      this.nivelDeEscolaridades.set(
        this.fillComponentAttributesFromResponseBody([...this.nivelDeEscolaridadeService.nivelDeEscolaridades()]),
      );
    });
    effect(() => {
      const activatedRouteState = this.activatedRouteState();
      untracked(() => {
        // Only watch for route changes. Other signals should be ignored.
        this.fillComponentAttributeFromRoute(activatedRouteState.queryParamMap, activatedRouteState.data);
        this.load();
      });
    });
  }

  trackId = (item: INivelDeEscolaridade): number => this.nivelDeEscolaridadeService.getNivelDeEscolaridadeIdentifier(item);

  delete(nivelDeEscolaridade: INivelDeEscolaridade): void {
    const modalRef = this.modalService.open(NivelDeEscolaridadeDeleteDialog, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.nivelDeEscolaridade = nivelDeEscolaridade;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed
      .pipe(
        filter(reason => reason === ITEM_DELETED_EVENT),
        tap(() => this.load()),
      )
      .subscribe();
  }

  load(): void {
    this.queryBackend();
  }

  navigateToWithComponentValues(event: SortState): void {
    this.handleNavigation(event);
  }

  protected fillComponentAttributeFromRoute(params: ParamMap, data: Data): void {
    this.sortState.set(this.sortService.parseSortParam(params.get(SORT) ?? data[DEFAULT_SORT_DATA]));
  }

  protected refineData(data: INivelDeEscolaridade[]): INivelDeEscolaridade[] {
    const { predicate, order } = this.sortState();
    return predicate && order ? data.sort(this.sortService.startSort({ predicate, order })) : data;
  }

  protected fillComponentAttributesFromResponseBody(data: INivelDeEscolaridade[]): INivelDeEscolaridade[] {
    return this.refineData(data);
  }

  protected queryBackend(): void {
    const queryObject: any = {
      sort: this.sortService.buildSortParam(this.sortState()),
    };
    this.nivelDeEscolaridadeService.nivelDeEscolaridadesParams.set(queryObject);
  }

  protected handleNavigation(sortState: SortState): void {
    const queryParamsObj = {
      sort: this.sortService.buildSortParam(sortState),
    };

    this.router.navigate(['./'], {
      relativeTo: this.activatedRoute,
      queryParams: queryParamsObj,
    });
  }
}
