import { ISexo, NewSexo } from './sexo.model';

export const sampleWithRequiredData: ISexo = {
  id: 22140,
};

export const sampleWithPartialData: ISexo = {
  id: 11684,
  descricao: 'opaco inasmuch aw',
};

export const sampleWithFullData: ISexo = {
  id: 19418,
  nome: 'rápido sumir',
  descricao: 'ouch sol',
};

export const sampleWithNewData: NewSexo = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
