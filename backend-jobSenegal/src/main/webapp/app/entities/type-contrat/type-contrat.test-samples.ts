import { ITypeContrat, NewTypeContrat } from './type-contrat.model';

export const sampleWithRequiredData: ITypeContrat = {
  id: 19173,
  libelle: 'main-d’œuvre précisément',
};

export const sampleWithPartialData: ITypeContrat = {
  id: 3178,
  libelle: 'avant de éprouver cyan',
};

export const sampleWithFullData: ITypeContrat = {
  id: 1815,
  libelle: 'quitte à rédaction',
  description: 'de manière à ce que si bien que',
};

export const sampleWithNewData: NewTypeContrat = {
  libelle: 'd’autant que ignorer',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
