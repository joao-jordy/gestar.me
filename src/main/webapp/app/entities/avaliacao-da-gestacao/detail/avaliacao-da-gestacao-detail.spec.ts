import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { AvaliacaoDaGestacaoDetail } from './avaliacao-da-gestacao-detail';

describe('AvaliacaoDaGestacao Management Detail Component', () => {
  let comp: AvaliacaoDaGestacaoDetail;
  let fixture: ComponentFixture<AvaliacaoDaGestacaoDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./avaliacao-da-gestacao-detail').then(m => m.AvaliacaoDaGestacaoDetail),
              resolve: { avaliacaoDaGestacao: () => of({ id: 26044 }) },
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
    fixture = TestBed.createComponent(AvaliacaoDaGestacaoDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load avaliacaoDaGestacao on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', AvaliacaoDaGestacaoDetail);

      // THEN
      expect(instance.avaliacaoDaGestacao()).toEqual(expect.objectContaining({ id: 26044 }));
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
