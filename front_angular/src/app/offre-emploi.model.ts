import { User } from "./user.model";
import { Utilisateur } from "./auth.service";

export interface OffreEmploi {
  id?: number;
  titre: string;
  description: string;
  datePublication?: Date;
  dateExpiration?: Date;
  salaireMin?: number;
  salaireMax?: number;
  estActive?: boolean;
  recruteurId: number;
  typeContratId: number;
  localisationId: number;

  // Jointures
  recruteur?: Recruteur;
  typeContrat?: TypeContrat;
  localisation?: Localisation;
  candidatures?: Candidature[];
}

export interface TypeContrat {
  id?: number;
  libelle: string;
  description?: string;
}

export interface Localisation {
  id?: number;
  region?: string;
  departement?: string;
  ville?: string;
}

export interface Recruteur {
  id?: number;
  nomEntreprise?: string;
  secteurActivite?: string;
  adresseEntreprise?: string;
  utilisateurId: number;

  // Jointures
  utilisateur?: Utilisateur;
  user?: User;
  offres?: OffreEmploi[];
}

export interface Candidat {
  id?: number;
  dateNaissance?: Date;
  niveauEtude?: string;
  competences?: string;
  utilisateurId: number;

  // Jointures
  utilisateur?: Utilisateur;
  user?: User;
  cvs?: Cv[];
  candidatures?: Candidature[];
}

export interface Cv {
  id?: number;
  fichier: any; // longblob
  fichierContentType: string;
  dateDepot?: Date;
  estPublic?: boolean;
  candidatId: number;

  // Jointure
  candidat?: Candidat;
}

export interface Candidature {
  id?: number;
  datePostulation?: Date;
  statut?: string;
  lettreMotivation?: string;
  candidatId: number;
  offreId: number;

  // Jointures
  candidat?: Candidat;
  offre?: OffreEmploi;
}
