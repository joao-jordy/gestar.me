export interface IEstadoCivil {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewEstadoCivil = Omit<IEstadoCivil, 'id'> & { id: null };
