import { IDoula, NewDoula } from './doula.model';

export const sampleWithRequiredData: IDoula = {
  id: 7671,
};

export const sampleWithPartialData: IDoula = {
  id: 20540,
  nome: 'ouch um',
};

export const sampleWithFullData: IDoula = {
  id: 12458,
  nome: 'till preocupado',
  descricao: 'tightly',
};

export const sampleWithNewData: NewDoula = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
