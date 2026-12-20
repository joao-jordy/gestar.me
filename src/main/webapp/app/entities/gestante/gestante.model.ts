import dayjs from 'dayjs/esm';

import { IEstadoCivil } from 'app/entities/estado-civil/estado-civil.model';
import { INivelDeEscolaridade } from 'app/entities/nivel-de-escolaridade/nivel-de-escolaridade.model';
import { IOcupacao } from 'app/entities/ocupacao/ocupacao.model';
import { IPlanoDeSaude } from 'app/entities/plano-de-saude/plano-de-saude.model';
import { IProfissao } from 'app/entities/profissao/profissao.model';
import { ITipoSanguineo } from 'app/entities/tipo-sanguineo/tipo-sanguineo.model';
import { IUnidadeFederativa } from 'app/entities/unidade-federativa/unidade-federativa.model';

export interface IGestante {
  id: number;
  dataDeCadastro?: dayjs.Dayjs | null;
  nomeCompleto?: string | null;
  cpf?: string | null;
  rg?: string | null;
  dataDeNascimento?: dayjs.Dayjs | null;
  email?: string | null;
  celular?: string | null;
  telefoneFixo?: string | null;
  logradouro?: string | null;
  numero?: string | null;
  complemento?: string | null;
  bairro?: string | null;
  cep?: string | null;
  cidade?: string | null;
  profissao?: IProfissao | null;
  ocupacao?: IOcupacao | null;
  nivelDeEscolaridade?: INivelDeEscolaridade | null;
  planoDeSaude?: IPlanoDeSaude | null;
  tipoSanguineo?: ITipoSanguineo | null;
  estadoCivil?: IEstadoCivil | null;
  unidadeFederativa?: IUnidadeFederativa | null;
}

export type NewGestante = Omit<IGestante, 'id'> & { id: null };
