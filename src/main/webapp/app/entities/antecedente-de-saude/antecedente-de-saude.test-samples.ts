import { IAntecedenteDeSaude, NewAntecedenteDeSaude } from './antecedente-de-saude.model';

export const sampleWithRequiredData: IAntecedenteDeSaude = {
  id: 6498,
};

export const sampleWithPartialData: IAntecedenteDeSaude = {
  id: 30472,
};

export const sampleWithFullData: IAntecedenteDeSaude = {
  id: 1054,
  nome: 'whoa',
  descricao: 'ha uh-huh',
};

export const sampleWithNewData: NewAntecedenteDeSaude = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
