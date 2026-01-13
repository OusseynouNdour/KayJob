import { IUtilisateur } from 'app/entities/utilisateur/utilisateur.model';

export interface IRecruteur {
  id: number;
  nomEntreprise?: string | null;
  secteurActivite?: string | null;
  adresseEntreprise?: string | null;
  utilisateur?: Pick<IUtilisateur, 'id'> | null;
}

export type NewRecruteur = Omit<IRecruteur, 'id'> & { id: null };
