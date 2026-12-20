import { IMedico, NewMedico } from './medico.model';

export const sampleWithRequiredData: IMedico = {
  id: 25746,
};

export const sampleWithPartialData: IMedico = {
  id: 20912,
  descricao: 'through alegre',
};

export const sampleWithFullData: IMedico = {
  id: 30680,
  nome: 'concerning',
  descricao: 'inspirar consequently girar',
};

export const sampleWithNewData: NewMedico = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
