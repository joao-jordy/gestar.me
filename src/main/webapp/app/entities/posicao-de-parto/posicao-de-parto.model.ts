export interface IPosicaoDeParto {
  id: number;
  nome?: string | null;
  descricao?: string | null;
}

export type NewPosicaoDeParto = Omit<IPosicaoDeParto, 'id'> & { id: null };
