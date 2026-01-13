import dayjs from 'dayjs/esm';

import { IOffreEmploi, NewOffreEmploi } from './offre-emploi.model';

export const sampleWithRequiredData: IOffreEmploi = {
  id: 11534,
  titre: 'en face de',
  description: 'avant que',
};

export const sampleWithPartialData: IOffreEmploi = {
  id: 19609,
  titre: 'décrocher bien oh',
  description: 'police',
  datePublication: dayjs('2025-08-01T00:10'),
  dateExpiration: dayjs('2025-08-01T18:38'),
  estActive: false,
};

export const sampleWithFullData: IOffreEmploi = {
  id: 19852,
  titre: 'fumer ha ha',
  description: 'incalculable puisque',
  datePublication: dayjs('2025-08-01T09:04'),
  dateExpiration: dayjs('2025-08-01T12:11'),
  salaireMin: 3226.21,
  salaireMax: 7392.98,
  estActive: false,
};

export const sampleWithNewData: NewOffreEmploi = {
  titre: 'croâ à même parce que',
  description: 'depuis afin que sincère',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
