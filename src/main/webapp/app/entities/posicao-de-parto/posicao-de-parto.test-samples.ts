import { IPosicaoDeParto, NewPosicaoDeParto } from './posicao-de-parto.model';

export const sampleWithRequiredData: IPosicaoDeParto = {
  id: 2263,
};

export const sampleWithPartialData: IPosicaoDeParto = {
  id: 21521,
  descricao: 'giz',
};

export const sampleWithFullData: IPosicaoDeParto = {
  id: 24316,
  nome: 'given azedo',
  descricao: 'kindly pish delightfully',
};

export const sampleWithNewData: NewPosicaoDeParto = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
