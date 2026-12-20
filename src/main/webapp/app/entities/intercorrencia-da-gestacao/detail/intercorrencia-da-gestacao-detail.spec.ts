import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { IntercorrenciaDaGestacaoDetail } from './intercorrencia-da-gestacao-detail';

describe('IntercorrenciaDaGestacao Management Detail Component', () => {
  let comp: IntercorrenciaDaGestacaoDetail;
  let fixture: ComponentFixture<IntercorrenciaDaGestacaoDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./intercorrencia-da-gestacao-detail').then(m => m.IntercorrenciaDaGestacaoDetail),
              resolve: { intercorrenciaDaGestacao: () => of({ id: 21632 }) },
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
    fixture = TestBed.createComponent(IntercorrenciaDaGestacaoDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load intercorrenciaDaGestacao on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', IntercorrenciaDaGestacaoDetail);

      // THEN
      expect(instance.intercorrenciaDaGestacao()).toEqual(expect.objectContaining({ id: 21632 }));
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
