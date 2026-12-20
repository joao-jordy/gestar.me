export interface IGrauDeParentesco {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewGrauDeParentesco = Omit<IGrauDeParentesco, 'id'> & { id: null };
