export interface User {
 id?: number;
  nom: string;
  email: string;
  password?: string;
  prenom: string;
  telephone?: string;
  adresse?: string;
  ville?: string;
  localisation?: string;
  role?: 'CLIENT' | 'TRANSPORTEUR' | 'ADMIN';
}
