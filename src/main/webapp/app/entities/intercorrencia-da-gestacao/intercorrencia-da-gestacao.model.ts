export interface IIntercorrenciaDaGestacao {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewIntercorrenciaDaGestacao = Omit<IIntercorrenciaDaGestacao, 'id'> & { id: null };
