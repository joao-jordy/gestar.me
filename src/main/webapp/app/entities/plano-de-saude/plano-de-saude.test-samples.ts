import { IPlanoDeSaude, NewPlanoDeSaude } from './plano-de-saude.model';

export const sampleWithRequiredData: IPlanoDeSaude = {
  id: 6149,
};

export const sampleWithPartialData: IPlanoDeSaude = {
  id: 30087,
  codigo: 'modelar finally',
};

export const sampleWithFullData: IPlanoDeSaude = {
  id: 14764,
  nome: 'novo psst aha',
  codigo: 'visível paredes barring',
  descricao: 'ocupado frango woot',
};

export const sampleWithNewData: NewPlanoDeSaude = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
