import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { IndicacaoDeCesareaDetail } from './indicacao-de-cesarea-detail';

describe('IndicacaoDeCesarea Management Detail Component', () => {
  let comp: IndicacaoDeCesareaDetail;
  let fixture: ComponentFixture<IndicacaoDeCesareaDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./indicacao-de-cesarea-detail').then(m => m.IndicacaoDeCesareaDetail),
              resolve: { indicacaoDeCesarea: () => of({ id: 7884 }) },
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
    fixture = TestBed.createComponent(IndicacaoDeCesareaDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load indicacaoDeCesarea on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', IndicacaoDeCesareaDetail);

      // THEN
      expect(instance.indicacaoDeCesarea()).toEqual(expect.objectContaining({ id: 7884 }));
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
