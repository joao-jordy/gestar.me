import { IViaDeParto, NewViaDeParto } from './via-de-parto.model';

export const sampleWithRequiredData: IViaDeParto = {
  id: 17378,
};

export const sampleWithPartialData: IViaDeParto = {
  id: 27931,
};

export const sampleWithFullData: IViaDeParto = {
  id: 14785,
  nome: 'abrir',
  descricao: 'esperar',
};

export const sampleWithNewData: NewViaDeParto = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
