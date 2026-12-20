import { IBebe } from 'app/entities/bebe/bebe.model';

export interface IAspectoDoRecemNascido {
  id: number;
  nome?: string | null;
  descricao?: string | null;
  bebes?: IBebe[] | null;
}

export type NewAspectoDoRecemNascido = Omit<IAspectoDoRecemNascido, 'id'> & { id: null };
