export interface INivelDeEscolaridade {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewNivelDeEscolaridade = Omit<INivelDeEscolaridade, 'id'> & { id: null };
