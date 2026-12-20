import { IEspecialidadeMedica, NewEspecialidadeMedica } from './especialidade-medica.model';

export const sampleWithRequiredData: IEspecialidadeMedica = {
  id: 21670,
};

export const sampleWithPartialData: IEspecialidadeMedica = {
  id: 10472,
  descricao: 'out underneath whereas',
};

export const sampleWithFullData: IEspecialidadeMedica = {
  id: 25341,
  nome: 'than cheerfully streaming',
  descricao: 'ick even árvore',
};

export const sampleWithNewData: NewEspecialidadeMedica = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
