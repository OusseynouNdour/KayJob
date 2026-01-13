export interface Utilisateur {
  id?: number;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  password: string;
  dateInscription?: Date;
  actif?: boolean;
  role?: string;
}
