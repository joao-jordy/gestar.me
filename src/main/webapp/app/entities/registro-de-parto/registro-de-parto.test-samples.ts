import dayjs from 'dayjs/esm';

import { IRegistroDeParto, NewRegistroDeParto } from './registro-de-parto.model';

export const sampleWithRequiredData: IRegistroDeParto = {
  id: 27482,
};

export const sampleWithPartialData: IRegistroDeParto = {
  id: 19305,
  dataDoParto: dayjs('2026-12-20T23:27'),
  duracaoEmHoras: 10474.54,
};

export const sampleWithFullData: IRegistroDeParto = {
  id: 31418,
  dataDoParto: dayjs('2026-12-20T13:51'),
  duracaoEmHoras: 17465.09,
  observacao: 'atmosfera',
};

export const sampleWithNewData: NewRegistroDeParto = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
