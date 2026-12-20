import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { EspecialidadeMedicaDetail } from './especialidade-medica-detail';

describe('EspecialidadeMedica Management Detail Component', () => {
  let comp: EspecialidadeMedicaDetail;
  let fixture: ComponentFixture<EspecialidadeMedicaDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./especialidade-medica-detail').then(m => m.EspecialidadeMedicaDetail),
              resolve: { especialidadeMedica: () => of({ id: 27715 }) },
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
    fixture = TestBed.createComponent(EspecialidadeMedicaDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load especialidadeMedica on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', EspecialidadeMedicaDetail);

      // THEN
      expect(instance.especialidadeMedica()).toEqual(expect.objectContaining({ id: 27715 }));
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
