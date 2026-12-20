export interface IViaDeParto {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewViaDeParto = Omit<IViaDeParto, 'id'> & { id: null };
