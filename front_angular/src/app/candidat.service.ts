// src/app/services/candidat.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Candidat {
  id?: number;
  dateNaissance: string;
  niveauEtude: string;
  competences: string;
  utilisateurId: number;
}

@Injectable({
  providedIn: 'root'
})
export class CandidatService {
  private apiUrl = 'http://localhost:8080/api/public/candidats';

  constructor(private http: HttpClient) {}

  create(candidat: Candidat): Observable<Candidat> {
    return this.http.post<Candidat>(this.apiUrl, candidat);
  }

  // Autres méthodes si nécessaires
  findAll(): Observable<Candidat[]> {
    return this.http.get<Candidat[]>(this.apiUrl);
  }
}
