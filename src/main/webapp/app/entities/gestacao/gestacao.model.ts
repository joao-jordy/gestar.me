import dayjs from 'dayjs/esm';

import { IGestante } from 'app/entities/gestante/gestante.model';

export interface IGestacao {
  id: number;
  dataUltimaMenstruacao?: dayjs.Dayjs | null;
  dataDePartoProvavel?: dayjs.Dayjs | null;
  dataDePartoUltrassom?: dayjs.Dayjs | null;
  observacao?: string | null;
  gestante?: IGestante | null;
}

export type NewGestacao = Omit<IGestacao, 'id'> & { id: null };
