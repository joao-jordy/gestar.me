import { IRegistroDeParto } from 'app/entities/registro-de-parto/registro-de-parto.model';

export interface IIndicacaoDeCesarea {
  id: number;
  nome?: string | null;
  descricao?: string | null;
  registroDePartos?: IRegistroDeParto[] | null;
}

export type NewIndicacaoDeCesarea = Omit<IIndicacaoDeCesarea, 'id'> & { id: null };
