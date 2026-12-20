export interface IOcupacao {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewOcupacao = Omit<IOcupacao, 'id'> & { id: null };
