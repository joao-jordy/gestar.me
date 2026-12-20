import { ITipoSanguineo, NewTipoSanguineo } from './tipo-sanguineo.model';

export const sampleWithRequiredData: ITipoSanguineo = {
  id: 18778,
};

export const sampleWithPartialData: ITipoSanguineo = {
  id: 8327,
};

export const sampleWithFullData: ITipoSanguineo = {
  id: 28585,
  nome: 'esticar carteira',
  descricao: 'brr mãe wherever',
};

export const sampleWithNewData: NewTipoSanguineo = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
