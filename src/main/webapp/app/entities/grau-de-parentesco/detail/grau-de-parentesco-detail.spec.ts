import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { GrauDeParentescoDetail } from './grau-de-parentesco-detail';

describe('GrauDeParentesco Management Detail Component', () => {
  let comp: GrauDeParentescoDetail;
  let fixture: ComponentFixture<GrauDeParentescoDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./grau-de-parentesco-detail').then(m => m.GrauDeParentescoDetail),
              resolve: { grauDeParentesco: () => of({ id: 19789 }) },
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
    fixture = TestBed.createComponent(GrauDeParentescoDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load grauDeParentesco on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', GrauDeParentescoDetail);

      // THEN
      expect(instance.grauDeParentesco()).toEqual(expect.objectContaining({ id: 19789 }));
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
