import dayjs from 'dayjs/esm';

import { IUtilisateur, NewUtilisateur } from './utilisateur.model';

export const sampleWithRequiredData: IUtilisateur = {
  id: 7635,
  nom: 'vaste derechef',
  prenom: 'quasiment',
  email: 'Bertrand.Rolland@gmail.com',
  password: 'séculaire amorphe en outre de',
};

export const sampleWithPartialData: IUtilisateur = {
  id: 12643,
  nom: 'quelque cyan de peur que',
  prenom: 'à cause de à seule fin de',
  email: 'Aubertine.Collet@gmail.com',
  password: 'lors de deviner',
};

export const sampleWithFullData: IUtilisateur = {
  id: 18250,
  nom: 'si bien que concernant',
  prenom: 'résister',
  email: 'Yvonne.Philippe@hotmail.fr',
  telephone: '0400570546',
  password: 'pourvu que triathlète dans la mesure où',
  dateInscription: dayjs('2025-08-01T00:41'),
  actif: false,
  role: 'CANDIDAT',
};

export const sampleWithNewData: NewUtilisateur = {
  nom: 'hebdomadaire',
  prenom: 'de crainte que calme',
  email: 'Margot_Morin@yahoo.fr',
  password: 'perplexe placide',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
