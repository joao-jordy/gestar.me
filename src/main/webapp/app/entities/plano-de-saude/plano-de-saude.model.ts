export interface IPlanoDeSaude {
  id: number;
  nome?: string | null;
  codigo?: string | null;
  descricao?: string | null;
}

export type NewPlanoDeSaude = Omit<IPlanoDeSaude, 'id'> & { id: null };
