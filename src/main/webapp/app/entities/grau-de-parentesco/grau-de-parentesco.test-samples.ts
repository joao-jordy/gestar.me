import { IGrauDeParentesco, NewGrauDeParentesco } from './grau-de-parentesco.model';

export const sampleWithRequiredData: IGrauDeParentesco = {
  id: 32555,
};

export const sampleWithPartialData: IGrauDeParentesco = {
  id: 29886,
  nome: 'about though minus',
  descricao: 'even apropos afirmar',
};

export const sampleWithFullData: IGrauDeParentesco = {
  id: 7281,
  nome: 'until unexpectedly',
  descricao: 'ha artístico levantar',
};

export const sampleWithNewData: NewGrauDeParentesco = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
