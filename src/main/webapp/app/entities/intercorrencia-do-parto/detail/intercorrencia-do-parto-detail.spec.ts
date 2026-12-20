import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { IntercorrenciaDoPartoDetail } from './intercorrencia-do-parto-detail';

describe('IntercorrenciaDoParto Management Detail Component', () => {
  let comp: IntercorrenciaDoPartoDetail;
  let fixture: ComponentFixture<IntercorrenciaDoPartoDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./intercorrencia-do-parto-detail').then(m => m.IntercorrenciaDoPartoDetail),
              resolve: { intercorrenciaDoParto: () => of({ id: 18540 }) },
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
    fixture = TestBed.createComponent(IntercorrenciaDoPartoDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load intercorrenciaDoParto on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', IntercorrenciaDoPartoDetail);

      // THEN
      expect(instance.intercorrenciaDoParto()).toEqual(expect.objectContaining({ id: 18540 }));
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
