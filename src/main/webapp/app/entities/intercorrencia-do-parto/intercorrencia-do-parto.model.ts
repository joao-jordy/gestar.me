import { IRegistroDeParto } from 'app/entities/registro-de-parto/registro-de-parto.model';

export interface IIntercorrenciaDoParto {
  id: number;
  nome?: string | null;
  descricao?: string | null;
  registroDePartos?: IRegistroDeParto[] | null;
}

export type NewIntercorrenciaDoParto = Omit<IIntercorrenciaDoParto, 'id'> & { id: null };
