export interface IDoula {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewDoula = Omit<IDoula, 'id'> & { id: null };
