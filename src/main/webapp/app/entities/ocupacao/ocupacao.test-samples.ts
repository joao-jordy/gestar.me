import { IOcupacao, NewOcupacao } from './ocupacao.model';

export const sampleWithRequiredData: IOcupacao = {
  id: 26707,
};

export const sampleWithPartialData: IOcupacao = {
  id: 14059,
  nome: 'feijão above',
};

export const sampleWithFullData: IOcupacao = {
  id: 2304,
  nome: 'professor amargo',
  descricao: 'incidentally',
};

export const sampleWithNewData: NewOcupacao = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
