import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { PosicaoDePartoDetail } from './posicao-de-parto-detail';

describe('PosicaoDeParto Management Detail Component', () => {
  let comp: PosicaoDePartoDetail;
  let fixture: ComponentFixture<PosicaoDePartoDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./posicao-de-parto-detail').then(m => m.PosicaoDePartoDetail),
              resolve: { posicaoDeParto: () => of({ id: 20996 }) },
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
    fixture = TestBed.createComponent(PosicaoDePartoDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load posicaoDeParto on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', PosicaoDePartoDetail);

      // THEN
      expect(instance.posicaoDeParto()).toEqual(expect.objectContaining({ id: 20996 }));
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
