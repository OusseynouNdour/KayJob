import dayjs from 'dayjs/esm';

import { ICV, NewCV } from './cv.model';

export const sampleWithRequiredData: ICV = {
  id: 14385,
  fichier: '../fake-data/blob/hipster.png',
  fichierContentType: 'unknown',
};

export const sampleWithPartialData: ICV = {
  id: 13276,
  fichier: '../fake-data/blob/hipster.png',
  fichierContentType: 'unknown',
  dateDepot: dayjs('2025-08-01T20:35'),
};

export const sampleWithFullData: ICV = {
  id: 18597,
  fichier: '../fake-data/blob/hipster.png',
  fichierContentType: 'unknown',
  dateDepot: dayjs('2025-08-01T00:56'),
  estPublic: true,
};

export const sampleWithNewData: NewCV = {
  fichier: '../fake-data/blob/hipster.png',
  fichierContentType: 'unknown',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
