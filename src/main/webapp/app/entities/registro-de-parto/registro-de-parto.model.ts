import dayjs from 'dayjs/esm';

import { IBebe } from 'app/entities/bebe/bebe.model';
import { IDoula } from 'app/entities/doula/doula.model';
import { IHospital } from 'app/entities/hospital/hospital.model';
import { IIndicacaoDeCesarea } from 'app/entities/indicacao-de-cesarea/indicacao-de-cesarea.model';
import { IIntercorrenciaDoParto } from 'app/entities/intercorrencia-do-parto/intercorrencia-do-parto.model';
import { ILocalDeNascimento } from 'app/entities/local-de-nascimento/local-de-nascimento.model';
import { IMedico } from 'app/entities/medico/medico.model';
import { IPosicaoDeParto } from 'app/entities/posicao-de-parto/posicao-de-parto.model';
import { IViaDeParto } from 'app/entities/via-de-parto/via-de-parto.model';

export interface IRegistroDeParto {
  id: number;
  dataDoParto?: dayjs.Dayjs | null;
  duracaoEmHoras?: number | null;
  observacao?: string | null;
  viaDePartoDesejada?: IViaDeParto | null;
  viaDePartoRealizada?: IViaDeParto | null;
  bebe?: IBebe | null;
  doula?: IDoula | null;
  obstetra?: IMedico | null;
  pediatra?: IMedico | null;
  hospital?: IHospital | null;
  posicaoDeParto?: IPosicaoDeParto | null;
  localDeNascimento?: ILocalDeNascimento | null;
  intercorrenciaDoPartos?: IIntercorrenciaDoParto[] | null;
  indicacaoDeCesareas?: IIndicacaoDeCesarea[] | null;
}

export type NewRegistroDeParto = Omit<IRegistroDeParto, 'id'> & { id: null };
