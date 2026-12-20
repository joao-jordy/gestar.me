import { IBebe, NewBebe } from './bebe.model';

export const sampleWithRequiredData: IBebe = {
  id: 1797,
};

export const sampleWithPartialData: IBebe = {
  id: 14695,
  idadeGestacionalEmSemanas: 15993.63,
  pesoEmGramas: 16861,
  capurroEmSemanas: 6894,
};

export const sampleWithFullData: IBebe = {
  id: 1753,
  nome: 'qua fritar',
  idadeGestacionalEmSemanas: 32039.51,
  pesoEmGramas: 25200.16,
  alturaEmCentimetros: 20297.45,
  intervaloClampeamentoEmMinutos: 28461.53,
  apgar: 'sombra yahoo barring',
  capurroEmSemanas: 216,
  observacao: 'per yowza mechanically',
};

export const sampleWithNewData: NewBebe = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
