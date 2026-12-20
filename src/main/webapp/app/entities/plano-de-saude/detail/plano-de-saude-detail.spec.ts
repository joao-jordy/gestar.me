import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { PlanoDeSaudeDetail } from './plano-de-saude-detail';

describe('PlanoDeSaude Management Detail Component', () => {
  let comp: PlanoDeSaudeDetail;
  let fixture: ComponentFixture<PlanoDeSaudeDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./plano-de-saude-detail').then(m => m.PlanoDeSaudeDetail),
              resolve: { planoDeSaude: () => of({ id: 22315 }) },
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
    fixture = TestBed.createComponent(PlanoDeSaudeDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load planoDeSaude on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', PlanoDeSaudeDetail);

      // THEN
      expect(instance.planoDeSaude()).toEqual(expect.objectContaining({ id: 22315 }));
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
