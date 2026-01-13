import { ILocalisation, NewLocalisation } from './localisation.model';

export const sampleWithRequiredData: ILocalisation = {
  id: 24192,
};

export const sampleWithPartialData: ILocalisation = {
  id: 22247,
  ville: 'retirer toc parlementaire',
};

export const sampleWithFullData: ILocalisation = {
  id: 26734,
  region: 'psitt baigner tellement',
  departement: 'membre titulaire',
  ville: 'chut',
};

export const sampleWithNewData: NewLocalisation = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
