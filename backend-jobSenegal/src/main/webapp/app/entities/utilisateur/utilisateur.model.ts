import dayjs from 'dayjs/esm';
import { EnumRole } from 'app/entities/enumerations/enum-role.model';

export interface IUtilisateur {
  id: number;
  nom?: string | null;
  prenom?: string | null;
  email?: string | null;
  telephone?: string | null;
  password?: string | null;
  dateInscription?: dayjs.Dayjs | null;
  actif?: boolean | null;
  role?: keyof typeof EnumRole | null;
}

export type NewUtilisateur = Omit<IUtilisateur, 'id'> & { id: null };
