import { IHospital, NewHospital } from './hospital.model';

export const sampleWithRequiredData: IHospital = {
  id: 31085,
  logradouro: 'preocupado pro',
  numero: 'enthusiast',
  complemento: 'presidir voto',
  bairro: 'armário fruta',
  cep: 'aha woef',
  cidade: 'yuck even soltar',
};

export const sampleWithPartialData: IHospital = {
  id: 4867,
  logradouro: 'excepting',
  numero: 'woot boo',
  complemento: 'properly senha woot',
  bairro: 'uselessly',
  cep: 'energeti',
  cidade: 'novo partir',
};

export const sampleWithFullData: IHospital = {
  id: 439,
  nome: 'perder ugh the',
  descricao: 'seguro arroz puxar',
  logradouro: 'whereas coolly',
  numero: 'far',
  complemento: 'ha jubilantly inteligente',
  bairro: 'furthermore',
  cep: 'cutucarX',
  cidade: 'which',
};

export const sampleWithNewData: NewHospital = {
  logradouro: 'likewise congelar softwar',
  numero: 'huzzah dif',
  complemento: 'apitar adventurously',
  bairro: 'psst aw',
  cep: 'actually',
  cidade: 'tímido thoroughly oof',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
