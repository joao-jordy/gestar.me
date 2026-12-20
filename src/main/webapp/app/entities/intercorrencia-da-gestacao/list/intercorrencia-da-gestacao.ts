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
import { IntercorrenciaDaGestacaoDeleteDialog } from '../delete/intercorrencia-da-gestacao-delete-dialog';
import { IIntercorrenciaDaGestacao } from '../intercorrencia-da-gestacao.model';
import { IntercorrenciaDaGestacaoService } from '../service/intercorrencia-da-gestacao.service';

@Component({
  selector: 'jhi-intercorrencia-da-gestacao',
  templateUrl: './intercorrencia-da-gestacao.html',
  imports: [RouterLink, FontAwesomeModule, AlertError, Alert, SortDirective, SortByDirective, TranslateDirective],
})
export class IntercorrenciaDaGestacao {
  readonly intercorrenciaDaGestacaos = signal<IIntercorrenciaDaGestacao[]>([]);

  sortState = sortStateSignal({});

  readonly router = inject(Router);
  protected readonly intercorrenciaDaGestacaoService = inject(IntercorrenciaDaGestacaoService);
  // eslint-disable-next-line @typescript-eslint/member-ordering
  readonly isLoading = this.intercorrenciaDaGestacaoService.intercorrenciaDaGestacaosResource.isLoading;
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
      this.intercorrenciaDaGestacaos.set(
        this.fillComponentAttributesFromResponseBody([...this.intercorrenciaDaGestacaoService.intercorrenciaDaGestacaos()]),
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

  trackId = (item: IIntercorrenciaDaGestacao): number => this.intercorrenciaDaGestacaoService.getIntercorrenciaDaGestacaoIdentifier(item);

  delete(intercorrenciaDaGestacao: IIntercorrenciaDaGestacao): void {
    const modalRef = this.modalService.open(IntercorrenciaDaGestacaoDeleteDialog, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.intercorrenciaDaGestacao = intercorrenciaDaGestacao;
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

  protected refineData(data: IIntercorrenciaDaGestacao[]): IIntercorrenciaDaGestacao[] {
    const { predicate, order } = this.sortState();
    return predicate && order ? data.sort(this.sortService.startSort({ predicate, order })) : data;
  }

  protected fillComponentAttributesFromResponseBody(data: IIntercorrenciaDaGestacao[]): IIntercorrenciaDaGestacao[] {
    return this.refineData(data);
  }

  protected queryBackend(): void {
    const queryObject: any = {
      sort: this.sortService.buildSortParam(this.sortState()),
    };
    this.intercorrenciaDaGestacaoService.intercorrenciaDaGestacaosParams.set(queryObject);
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
