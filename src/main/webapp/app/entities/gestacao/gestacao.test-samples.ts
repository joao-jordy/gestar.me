import dayjs from 'dayjs/esm';

import { IGestacao, NewGestacao } from './gestacao.model';

export const sampleWithRequiredData: IGestacao = {
  id: 8646,
};

export const sampleWithPartialData: IGestacao = {
  id: 12847,
  dataUltimaMenstruacao: dayjs('2026-12-20T21:44'),
  dataDePartoUltrassom: dayjs('2026-12-20T22:30'),
  observacao: 'gah over',
};

export const sampleWithFullData: IGestacao = {
  id: 5400,
  dataUltimaMenstruacao: dayjs('2026-12-20T00:56'),
  dataDePartoProvavel: dayjs('2026-12-20T04:13'),
  dataDePartoUltrassom: dayjs('2026-12-20T21:31'),
  observacao: 'phew over ah',
};

export const sampleWithNewData: NewGestacao = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
