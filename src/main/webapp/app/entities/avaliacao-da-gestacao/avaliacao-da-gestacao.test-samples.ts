import dayjs from 'dayjs/esm';

import { IAvaliacaoDaGestacao, NewAvaliacaoDaGestacao } from './avaliacao-da-gestacao.model';

export const sampleWithRequiredData: IAvaliacaoDaGestacao = {
  id: 27890,
};

export const sampleWithPartialData: IAvaliacaoDaGestacao = {
  id: 7101,
};

export const sampleWithFullData: IAvaliacaoDaGestacao = {
  id: 32368,
  dataDaAvaliacao: dayjs('2026-12-20T16:56'),
};

export const sampleWithNewData: NewAvaliacaoDaGestacao = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
