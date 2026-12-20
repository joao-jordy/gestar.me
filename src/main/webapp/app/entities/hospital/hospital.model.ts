import { IUnidadeFederativa } from 'app/entities/unidade-federativa/unidade-federativa.model';

export interface IHospital {
  id: number;
  nome?: string | null;
  descricao?: string | null;
  logradouro?: string | null;
  numero?: string | null;
  complemento?: string | null;
  bairro?: string | null;
  cep?: string | null;
  cidade?: string | null;
  unidadeFederativa?: IUnidadeFederativa | null;
}

export type NewHospital = Omit<IHospital, 'id'> & { id: null };
