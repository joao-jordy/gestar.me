import { ILocalDeNascimento, NewLocalDeNascimento } from './local-de-nascimento.model';

export const sampleWithRequiredData: ILocalDeNascimento = {
  id: 30345,
};

export const sampleWithPartialData: ILocalDeNascimento = {
  id: 32582,
  nome: 'if',
  descricao: 'till excepting',
};

export const sampleWithFullData: ILocalDeNascimento = {
  id: 11068,
  nome: 'opaco however instead',
  descricao: 'before meh',
};

export const sampleWithNewData: NewLocalDeNascimento = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
