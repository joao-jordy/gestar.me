import { IIntercorrenciaDoParto, NewIntercorrenciaDoParto } from './intercorrencia-do-parto.model';

export const sampleWithRequiredData: IIntercorrenciaDoParto = {
  id: 21711,
};

export const sampleWithPartialData: IIntercorrenciaDoParto = {
  id: 23290,
};

export const sampleWithFullData: IIntercorrenciaDoParto = {
  id: 2009,
  nome: 'bah',
  descricao: 'duvidar vaca phooey',
};

export const sampleWithNewData: NewIntercorrenciaDoParto = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
