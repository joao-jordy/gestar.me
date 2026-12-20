import { IAvaliacaoDaGestacao } from 'app/entities/avaliacao-da-gestacao/avaliacao-da-gestacao.model';
import { IGrauDeParentesco } from 'app/entities/grau-de-parentesco/grau-de-parentesco.model';

export interface IAntecedenteDeSaude {
  id: number;
  nome?: string | null;
  descricao?: string | null;
  grauDeParentesco?: IGrauDeParentesco | null;
  avaliacaoDaGestacaos?: IAvaliacaoDaGestacao[] | null;
}

export type NewAntecedenteDeSaude = Omit<IAntecedenteDeSaude, 'id'> & { id: null };
