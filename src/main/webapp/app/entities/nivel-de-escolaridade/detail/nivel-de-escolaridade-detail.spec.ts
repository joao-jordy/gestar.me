import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { NivelDeEscolaridadeDetail } from './nivel-de-escolaridade-detail';

describe('NivelDeEscolaridade Management Detail Component', () => {
  let comp: NivelDeEscolaridadeDetail;
  let fixture: ComponentFixture<NivelDeEscolaridadeDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./nivel-de-escolaridade-detail').then(m => m.NivelDeEscolaridadeDetail),
              resolve: { nivelDeEscolaridade: () => of({ id: 15347 }) },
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
    fixture = TestBed.createComponent(NivelDeEscolaridadeDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load nivelDeEscolaridade on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', NivelDeEscolaridadeDetail);

      // THEN
      expect(instance.nivelDeEscolaridade()).toEqual(expect.objectContaining({ id: 15347 }));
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
