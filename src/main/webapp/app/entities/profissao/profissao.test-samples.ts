import { IProfissao, NewProfissao } from './profissao.model';

export const sampleWithRequiredData: IProfissao = {
  id: 30115,
};

export const sampleWithPartialData: IProfissao = {
  id: 62,
  nome: 'magro',
  descricao: 'projetar ick',
};

export const sampleWithFullData: IProfissao = {
  id: 31976,
  nome: 'greatly usually',
  descricao: 'needily estojo',
};

export const sampleWithNewData: NewProfissao = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
