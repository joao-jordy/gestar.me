import dayjs from 'dayjs/esm';

import { IAntecedenteDeSaude } from 'app/entities/antecedente-de-saude/antecedente-de-saude.model';
import { IGestacao } from 'app/entities/gestacao/gestacao.model';

export interface IAvaliacaoDaGestacao {
  id: number;
  dataDaAvaliacao?: dayjs.Dayjs | null;
  gestacao?: IGestacao | null;
  antecedenteDeSaudes?: IAntecedenteDeSaude[] | null;
}

export type NewAvaliacaoDaGestacao = Omit<IAvaliacaoDaGestacao, 'id'> & { id: null };
