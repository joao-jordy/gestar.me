import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { AntecedenteDeSaudeDetail } from './antecedente-de-saude-detail';

describe('AntecedenteDeSaude Management Detail Component', () => {
  let comp: AntecedenteDeSaudeDetail;
  let fixture: ComponentFixture<AntecedenteDeSaudeDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./antecedente-de-saude-detail').then(m => m.AntecedenteDeSaudeDetail),
              resolve: { antecedenteDeSaude: () => of({ id: 5447 }) },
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
    fixture = TestBed.createComponent(AntecedenteDeSaudeDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load antecedenteDeSaude on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', AntecedenteDeSaudeDetail);

      // THEN
      expect(instance.antecedenteDeSaude()).toEqual(expect.objectContaining({ id: 5447 }));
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
