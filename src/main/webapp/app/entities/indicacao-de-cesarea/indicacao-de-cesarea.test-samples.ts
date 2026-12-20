import { IIndicacaoDeCesarea, NewIndicacaoDeCesarea } from './indicacao-de-cesarea.model';

export const sampleWithRequiredData: IIndicacaoDeCesarea = {
  id: 24241,
};

export const sampleWithPartialData: IIndicacaoDeCesarea = {
  id: 3191,
  descricao: 'recklessly',
};

export const sampleWithFullData: IIndicacaoDeCesarea = {
  id: 5022,
  nome: 'mortally',
  descricao: 'retangular',
};

export const sampleWithNewData: NewIndicacaoDeCesarea = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
