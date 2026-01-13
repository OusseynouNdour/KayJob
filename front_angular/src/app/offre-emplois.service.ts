import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  OffreEmploi,
  TypeContrat,
  Localisation,
  Recruteur,
  Candidat,
  Cv
} from './offre-emploi.model';

import { Candidature } from './offre-emploi.model';

@Injectable({
  providedIn: 'root'
})
export class OffreEmploiService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  // Offres
  getOffres(): Observable<OffreEmploi[]> {
    return this.http.get<OffreEmploi[]>(`${this.apiUrl}/offre-emplois`);
  }

  getOffresActives(): Observable<OffreEmploi[]> {
    return this.http.get<OffreEmploi[]>(`${this.apiUrl}/offre-emplois`);
  }

  getOffreById(id: number): Observable<OffreEmploi> {
    return this.http.get<OffreEmploi>(`${this.apiUrl}/offre-emplois/${id}`);
  }

  createOffre(offre: OffreEmploi): Observable<OffreEmploi> {
    return this.http.post<OffreEmploi>(`${this.apiUrl}/public/offre-emplois`, offre);
  }

  updateOffre(id: number, offre: OffreEmploi): Observable<OffreEmploi> {
    return this.http.put<OffreEmploi>(`${this.apiUrl}/offre-emplois/${id}`, offre);
  }

  deleteOffre(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/offre-emplois/${id}`);
  }

  // Types de contrat
  getTypesContrat(): Observable<TypeContrat[]> {
    return this.http.get<TypeContrat[]>(`${this.apiUrl}/type-contrats`);
  }

  // Localisations
  getLocalisations(): Observable<Localisation[]> {
    return this.http.get<Localisation[]>(`${this.apiUrl}/localisations`);
  }

  // Recruteurs
  getRecruteurs(): Observable<Recruteur[]> {
    return this.http.get<Recruteur[]>(`${this.apiUrl}/recruteurs`);
  }

  getRecruteurById(id: number): Observable<Recruteur> {
    return this.http.get<Recruteur>(`${this.apiUrl}/recruteurs/${id}`);
  }

  getRecruteurByUserId(userId: number): Observable<Recruteur> {
    return this.http.get<Recruteur>(`${this.apiUrl}/recruteurs/utilisateur/${userId}`);
  }

  // Candidats
  getCandidats(): Observable<Candidat[]> {
    return this.http.get<Candidat[]>(`${this.apiUrl}/candidats`);
  }

  getCandidatById(id: number): Observable<Candidat> {
    return this.http.get<Candidat>(`${this.apiUrl}/candidats/${id}`);
  }

  getCandidatByUserId(userId: number): Observable<Candidat> {
    return this.http.get<Candidat>(`${this.apiUrl}/candidats/utilisateur/${userId}`);
  }

  // CVs
  getCvByCandidatId(candidatId: number): Observable<Cv> {
    return this.http.get<Cv>(`${this.apiUrl}/cvs/candidat/${candidatId}`);
  }

  uploadCv(cv: FormData): Observable<Cv> {
    return this.http.post<Cv>(`${this.apiUrl}/cvs`, cv);
  }

  // Candidatures
  getCandidatures(): Observable<Candidature[]> {
    return this.http.get<Candidature[]>(`${this.apiUrl}/candidatures`);
  }

  getCandidaturesByOffre(offreId: number): Observable<Candidature[]> {
    return this.http.get<Candidature[]>(`${this.apiUrl}/candidatures/offre/${offreId}`);
  }

  getCandidaturesByCandidat(candidatId: number): Observable<Candidature[]> {
    return this.http.get<Candidature[]>(`${this.apiUrl}/candidatures/candidat/${candidatId}`);
  }

  postuler(candidature: Candidature): Observable<Candidature> {
    return this.http.post<Candidature>(`${this.apiUrl}/candidatures`, candidature);
  }

  updateStatutCandidature(id: number, statut: string): Observable<Candidature> {
    return this.http.patch<Candidature>(`${this.apiUrl}/candidatures/${id}/statut`, { statut });
  }
}
