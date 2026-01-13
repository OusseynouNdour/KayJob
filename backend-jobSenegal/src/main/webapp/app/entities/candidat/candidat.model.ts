import dayjs from 'dayjs/esm';
import { IUtilisateur } from 'app/entities/utilisateur/utilisateur.model';

export interface ICandidat {
  id: number;
  dateNaissance?: dayjs.Dayjs | null;
  niveauEtude?: string | null;
  competences?: string | null;
  utilisateur?: Pick<IUtilisateur, 'id'> | null;
}

export type NewCandidat = Omit<ICandidat, 'id'> & { id: null };
