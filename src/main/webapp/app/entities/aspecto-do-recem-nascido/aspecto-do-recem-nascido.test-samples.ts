import { IAspectoDoRecemNascido, NewAspectoDoRecemNascido } from './aspecto-do-recem-nascido.model';

export const sampleWithRequiredData: IAspectoDoRecemNascido = {
  id: 12082,
};

export const sampleWithPartialData: IAspectoDoRecemNascido = {
  id: 23820,
  nome: 'voto mentiroso',
  descricao: 'yuck',
};

export const sampleWithFullData: IAspectoDoRecemNascido = {
  id: 15500,
  nome: 'blah',
  descricao: 'inwardly instantly',
};

export const sampleWithNewData: NewAspectoDoRecemNascido = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
