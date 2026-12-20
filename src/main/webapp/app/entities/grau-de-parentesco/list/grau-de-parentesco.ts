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
import { GrauDeParentescoDeleteDialog } from '../delete/grau-de-parentesco-delete-dialog';
import { IGrauDeParentesco } from '../grau-de-parentesco.model';
import { GrauDeParentescoService } from '../service/grau-de-parentesco.service';

@Component({
  selector: 'jhi-grau-de-parentesco',
  templateUrl: './grau-de-parentesco.html',
  imports: [RouterLink, FontAwesomeModule, AlertError, Alert, SortDirective, SortByDirective, TranslateDirective],
})
export class GrauDeParentesco {
  readonly grauDeParentescos = signal<IGrauDeParentesco[]>([]);

  sortState = sortStateSignal({});

  readonly router = inject(Router);
  protected readonly grauDeParentescoService = inject(GrauDeParentescoService);
  // eslint-disable-next-line @typescript-eslint/member-ordering
  readonly isLoading = this.grauDeParentescoService.grauDeParentescosResource.isLoading;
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
      this.grauDeParentescos.set(this.fillComponentAttributesFromResponseBody([...this.grauDeParentescoService.grauDeParentescos()]));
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

  trackId = (item: IGrauDeParentesco): number => this.grauDeParentescoService.getGrauDeParentescoIdentifier(item);

  delete(grauDeParentesco: IGrauDeParentesco): void {
    const modalRef = this.modalService.open(GrauDeParentescoDeleteDialog, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.grauDeParentesco = grauDeParentesco;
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

  protected refineData(data: IGrauDeParentesco[]): IGrauDeParentesco[] {
    const { predicate, order } = this.sortState();
    return predicate && order ? data.sort(this.sortService.startSort({ predicate, order })) : data;
  }

  protected fillComponentAttributesFromResponseBody(data: IGrauDeParentesco[]): IGrauDeParentesco[] {
    return this.refineData(data);
  }

  protected queryBackend(): void {
    const queryObject: any = {
      sort: this.sortService.buildSortParam(this.sortState()),
    };
    this.grauDeParentescoService.grauDeParentescosParams.set(queryObject);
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
