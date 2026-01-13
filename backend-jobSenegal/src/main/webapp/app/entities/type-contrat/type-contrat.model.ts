export interface ITypeContrat {
  id: number;
  libelle?: string | null;
  description?: string | null;
}

export type NewTypeContrat = Omit<ITypeContrat, 'id'> & { id: null };
