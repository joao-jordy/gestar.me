export interface ILocalDeNascimento {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewLocalDeNascimento = Omit<ILocalDeNascimento, 'id'> & { id: null };
