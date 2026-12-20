export interface IUnidadeFederativa {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewUnidadeFederativa = Omit<IUnidadeFederativa, 'id'> & { id: null };
