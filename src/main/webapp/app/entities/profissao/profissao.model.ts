export interface IProfissao {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewProfissao = Omit<IProfissao, 'id'> & { id: null };
