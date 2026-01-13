import dayjs from 'dayjs/esm';
import { ICandidat } from 'app/entities/candidat/candidat.model';

export interface ICV {
  id: number;
  fichier?: string | null;
  fichierContentType?: string | null;
  dateDepot?: dayjs.Dayjs | null;
  estPublic?: boolean | null;
  candidat?: Pick<ICandidat, 'id'> | null;
}

export type NewCV = Omit<ICV, 'id'> & { id: null };
