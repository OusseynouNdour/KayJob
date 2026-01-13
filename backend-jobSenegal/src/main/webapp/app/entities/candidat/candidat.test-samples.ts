import dayjs from 'dayjs/esm';

import { ICandidat, NewCandidat } from './candidat.model';

export const sampleWithRequiredData: ICandidat = {
  id: 18880,
};

export const sampleWithPartialData: ICandidat = {
  id: 29576,
  dateNaissance: dayjs('2025-08-01'),
  niveauEtude: 'partenaire parfois miam',
  competences: 'super police',
};

export const sampleWithFullData: ICandidat = {
  id: 11710,
  dateNaissance: dayjs('2025-08-01'),
  niveauEtude: 'recta prout hôte',
  competences: 'exercer',
};

export const sampleWithNewData: NewCandidat = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
