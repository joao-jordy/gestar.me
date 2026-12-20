import dayjs from 'dayjs/esm';

import { IGestante, NewGestante } from './gestante.model';

export const sampleWithRequiredData: IGestante = {
  id: 29579,
  nomeCompleto: 'pesado regarding chegar',
  cpf: 'corajosoXXX',
  rg: 'urna',
  dataDeNascimento: dayjs('2026-12-20T10:17'),
  email: '-,%8@7QK.1ph(g=',
  celular: 'responsável',
  cep: 'psstXXXX',
  cidade: 'tijolo ew invisível',
};

export const sampleWithPartialData: IGestante = {
  id: 13781,
  nomeCompleto: 'eleição save',
  cpf: 'past otimis',
  rg: 'aboard triangul',
  dataDeNascimento: dayjs('2026-12-20T12:17'),
  email: '\'3G8X>@u"!5>.{m$<',
  celular: 'loudly unle',
  logradouro: 'where',
  complemento: 'amid oco',
  cep: 'bleakly ',
  cidade: 'amidst inteligente modelar',
};

export const sampleWithFullData: IGestante = {
  id: 19380,
  dataDeCadastro: dayjs('2026-12-20T13:27'),
  nomeCompleto: 'oco século',
  cpf: 'tímidoXXXXX',
  rg: 'psst',
  dataDeNascimento: dayjs('2026-12-20T13:11'),
  email: '/@rf>8m.~',
  celular: 'sapato temp',
  telefoneFixo: 'yahooXXXXX',
  logradouro: 'gato',
  numero: 'boo seguir',
  complemento: 'validar ativo incidentall',
  bairro: 'unto likewise',
  cep: 'phooeyXX',
  cidade: 'colorido sangrar elefante',
};

export const sampleWithNewData: NewGestante = {
  nomeCompleto: 'gracefully although softly',
  cpf: 'carroXXXXXX',
  rg: 'expirar astride',
  dataDeNascimento: dayjs('2026-12-20T13:59'),
  email: 'z0-iW@HQ+A7.N&.^5',
  celular: 'for oofXXXX',
  cep: 'whether ',
  cidade: 'drat',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
