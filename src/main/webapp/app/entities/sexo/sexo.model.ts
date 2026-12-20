export interface ISexo {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewSexo = Omit<ISexo, 'id'> & { id: null };
