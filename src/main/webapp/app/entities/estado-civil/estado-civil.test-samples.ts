import { IEstadoCivil, NewEstadoCivil } from './estado-civil.model';

export const sampleWithRequiredData: IEstadoCivil = {
  id: 15110,
};

export const sampleWithPartialData: IEstadoCivil = {
  id: 2228,
  nome: 'phooey',
  descricao: 'ouvido desorganizado',
};

export const sampleWithFullData: IEstadoCivil = {
  id: 13420,
  nome: 'rodoviária gosh',
  descricao: 'astride',
};

export const sampleWithNewData: NewEstadoCivil = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
