import dayjs from 'dayjs/esm';
import { ICandidat } from 'app/entities/candidat/candidat.model';
import { IOffreEmploi } from 'app/entities/offre-emploi/offre-emploi.model';
import { EnumStatut } from 'app/entities/enumerations/enum-statut.model';

export interface ICandidature {
  id: number;
  datePostulation?: dayjs.Dayjs | null;
  statut?: keyof typeof EnumStatut | null;
  lettreMotivation?: string | null;
  candidat?: Pick<ICandidat, 'id'> | null;
  offre?: Pick<IOffreEmploi, 'id'> | null;
}

export type NewCandidature = Omit<ICandidature, 'id'> & { id: null };
