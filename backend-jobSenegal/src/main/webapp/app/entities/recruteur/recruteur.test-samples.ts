import { IRecruteur, NewRecruteur } from './recruteur.model';

export const sampleWithRequiredData: IRecruteur = {
  id: 7612,
};

export const sampleWithPartialData: IRecruteur = {
  id: 10924,
  adresseEntreprise: 'devant de peur que',
};

export const sampleWithFullData: IRecruteur = {
  id: 22999,
  nomEntreprise: 'à partir de calmer',
  secteurActivite: 'du moment que puis',
  adresseEntreprise: 'témoigner comment',
};

export const sampleWithNewData: NewRecruteur = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
