import { OffreEmploi, Candidat } from "./offre-emploi.model";

export interface Candidature {
  id?: number;
  datePostulation?: Date;  // CORRECT : date_postulation en base
  statut?: string;
  lettreMotivation?: string;
  candidatId: number;
  offreId: number;

  // Jointures
  candidat?: Candidat;
  offre?: OffreEmploi;
}
