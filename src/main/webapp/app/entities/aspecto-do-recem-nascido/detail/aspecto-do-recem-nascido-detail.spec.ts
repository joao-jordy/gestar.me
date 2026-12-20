import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { AspectoDoRecemNascidoDetail } from './aspecto-do-recem-nascido-detail';

describe('AspectoDoRecemNascido Management Detail Component', () => {
  let comp: AspectoDoRecemNascidoDetail;
  let fixture: ComponentFixture<AspectoDoRecemNascidoDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./aspecto-do-recem-nascido-detail').then(m => m.AspectoDoRecemNascidoDetail),
              resolve: { aspectoDoRecemNascido: () => of({ id: 17137 }) },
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
    fixture = TestBed.createComponent(AspectoDoRecemNascidoDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load aspectoDoRecemNascido on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', AspectoDoRecemNascidoDetail);

      // THEN
      expect(instance.aspectoDoRecemNascido()).toEqual(expect.objectContaining({ id: 17137 }));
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
