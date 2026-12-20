export interface IEspecialidadeMedica {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewEspecialidadeMedica = Omit<IEspecialidadeMedica, 'id'> & { id: null };
