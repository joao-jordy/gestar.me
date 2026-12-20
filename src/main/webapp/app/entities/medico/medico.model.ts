import { IEspecialidadeMedica } from 'app/entities/especialidade-medica/especialidade-medica.model';

export interface IMedico {
  id: number;
  nome?: string | null;
  descricao?: string | null;
  especialidadeMedica?: IEspecialidadeMedica | null;
}

export type NewMedico = Omit<IMedico, 'id'> & { id: null };
