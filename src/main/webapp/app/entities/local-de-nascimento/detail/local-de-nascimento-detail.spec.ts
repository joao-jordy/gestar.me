import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { LocalDeNascimentoDetail } from './local-de-nascimento-detail';

describe('LocalDeNascimento Management Detail Component', () => {
  let comp: LocalDeNascimentoDetail;
  let fixture: ComponentFixture<LocalDeNascimentoDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./local-de-nascimento-detail').then(m => m.LocalDeNascimentoDetail),
              resolve: { localDeNascimento: () => of({ id: 12043 }) },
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
    fixture = TestBed.createComponent(LocalDeNascimentoDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load localDeNascimento on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', LocalDeNascimentoDetail);

      // THEN
      expect(instance.localDeNascimento()).toEqual(expect.objectContaining({ id: 12043 }));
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
