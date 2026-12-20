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
import { IAspectoDoRecemNascido } from '../aspecto-do-recem-nascido.model';
import { AspectoDoRecemNascidoDeleteDialog } from '../delete/aspecto-do-recem-nascido-delete-dialog';
import { AspectoDoRecemNascidoService } from '../service/aspecto-do-recem-nascido.service';

@Component({
  selector: 'jhi-aspecto-do-recem-nascido',
  templateUrl: './aspecto-do-recem-nascido.html',
  imports: [RouterLink, FontAwesomeModule, AlertError, Alert, SortDirective, SortByDirective, TranslateDirective],
})
export class AspectoDoRecemNascido {
  readonly aspectoDoRecemNascidos = signal<IAspectoDoRecemNascido[]>([]);

  sortState = sortStateSignal({});

  readonly router = inject(Router);
  protected readonly aspectoDoRecemNascidoService = inject(AspectoDoRecemNascidoService);
  // eslint-disable-next-line @typescript-eslint/member-ordering
  readonly isLoading = this.aspectoDoRecemNascidoService.aspectoDoRecemNascidosResource.isLoading;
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
      this.aspectoDoRecemNascidos.set(
        this.fillComponentAttributesFromResponseBody([...this.aspectoDoRecemNascidoService.aspectoDoRecemNascidos()]),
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

  trackId = (item: IAspectoDoRecemNascido): number => this.aspectoDoRecemNascidoService.getAspectoDoRecemNascidoIdentifier(item);

  delete(aspectoDoRecemNascido: IAspectoDoRecemNascido): void {
    const modalRef = this.modalService.open(AspectoDoRecemNascidoDeleteDialog, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.aspectoDoRecemNascido = aspectoDoRecemNascido;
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

  protected refineData(data: IAspectoDoRecemNascido[]): IAspectoDoRecemNascido[] {
    const { predicate, order } = this.sortState();
    return predicate && order ? data.sort(this.sortService.startSort({ predicate, order })) : data;
  }

  protected fillComponentAttributesFromResponseBody(data: IAspectoDoRecemNascido[]): IAspectoDoRecemNascido[] {
    return this.refineData(data);
  }

  protected queryBackend(): void {
    const queryObject: any = {
      sort: this.sortService.buildSortParam(this.sortState()),
    };
    this.aspectoDoRecemNascidoService.aspectoDoRecemNascidosParams.set(queryObject);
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
