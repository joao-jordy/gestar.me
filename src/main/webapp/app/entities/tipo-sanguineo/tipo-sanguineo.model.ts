export interface ITipoSanguineo {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewTipoSanguineo = Omit<ITipoSanguineo, 'id'> & { id: null };
