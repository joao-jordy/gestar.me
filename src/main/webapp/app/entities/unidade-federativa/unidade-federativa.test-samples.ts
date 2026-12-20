import { IUnidadeFederativa, NewUnidadeFederativa } from './unidade-federativa.model';

export const sampleWithRequiredData: IUnidadeFederativa = {
  id: 1450,
};

export const sampleWithPartialData: IUnidadeFederativa = {
  id: 24195,
  descricao: 'cleverly',
};

export const sampleWithFullData: IUnidadeFederativa = {
  id: 18665,
  nome: 'tossir humano jovem',
  descricao: 'sincero drat ansioso',
};

export const sampleWithNewData: NewUnidadeFederativa = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
