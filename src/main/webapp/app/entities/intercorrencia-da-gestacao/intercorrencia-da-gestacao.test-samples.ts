import { IIntercorrenciaDaGestacao, NewIntercorrenciaDaGestacao } from './intercorrencia-da-gestacao.model';

export const sampleWithRequiredData: IIntercorrenciaDaGestacao = {
  id: 4515,
};

export const sampleWithPartialData: IIntercorrenciaDaGestacao = {
  id: 9364,
  descricao: 'refrigerante cadeira surprisingly',
};

export const sampleWithFullData: IIntercorrenciaDaGestacao = {
  id: 31001,
  nome: 'vigiar',
  descricao: 'mau',
};

export const sampleWithNewData: NewIntercorrenciaDaGestacao = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
