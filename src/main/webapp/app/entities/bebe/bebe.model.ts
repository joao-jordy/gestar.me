import { IAspectoDoRecemNascido } from 'app/entities/aspecto-do-recem-nascido/aspecto-do-recem-nascido.model';
import { IGestacao } from 'app/entities/gestacao/gestacao.model';
import { IGestante } from 'app/entities/gestante/gestante.model';
import { ISexo } from 'app/entities/sexo/sexo.model';
import { ITipoSanguineo } from 'app/entities/tipo-sanguineo/tipo-sanguineo.model';

export interface IBebe {
  id: number;
  nome?: string | null;
  idadeGestacionalEmSemanas?: number | null;
  pesoEmGramas?: number | null;
  alturaEmCentimetros?: number | null;
  intervaloClampeamentoEmMinutos?: number | null;
  apgar?: string | null;
  capurroEmSemanas?: number | null;
  observacao?: string | null;
  gestante?: IGestante | null;
  gestacao?: IGestacao | null;
  tipoSanguineo?: ITipoSanguineo | null;
  sexo?: ISexo | null;
  aspectoDoRecemNascidos?: IAspectoDoRecemNascido[] | null;
}

export type NewBebe = Omit<IBebe, 'id'> & { id: null };
