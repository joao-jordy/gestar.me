import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { TipoSanguineoDetail } from './tipo-sanguineo-detail';

describe('TipoSanguineo Management Detail Component', () => {
  let comp: TipoSanguineoDetail;
  let fixture: ComponentFixture<TipoSanguineoDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./tipo-sanguineo-detail').then(m => m.TipoSanguineoDetail),
              resolve: { tipoSanguineo: () => of({ id: 4799 }) },
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    });
    const library = TestBed.inject(FaIconLibrary);
    library.addIcons(faArrowLeft);
    library.addIcons(faPencilAlt);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TipoSanguineoDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load tipoSanguineo on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', TipoSanguineoDetail);

      // THEN
      expect(instance.tipoSanguineo()).toEqual(expect.objectContaining({ id: 4799 }));
    });
  });

  describe('PreviousState', () => {
    it('should navigate to previous state', () => {
      vi.spyOn(globalThis.history, 'back');
      comp.previousState();
      expect(globalThis.history.back).toHaveBeenCalled();
    });
  });
});
