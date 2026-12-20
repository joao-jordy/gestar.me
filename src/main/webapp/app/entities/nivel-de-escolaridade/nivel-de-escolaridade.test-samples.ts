import { INivelDeEscolaridade, NewNivelDeEscolaridade } from './nivel-de-escolaridade.model';

export const sampleWithRequiredData: INivelDeEscolaridade = {
  id: 23214,
};

export const sampleWithPartialData: INivelDeEscolaridade = {
  id: 9646,
  descricao: 'praia huzzah ovelha',
};

export const sampleWithFullData: INivelDeEscolaridade = {
  id: 17520,
  nome: 'óculos beneath',
  descricao: 'absent',
};

export const sampleWithNewData: NewNivelDeEscolaridade = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
