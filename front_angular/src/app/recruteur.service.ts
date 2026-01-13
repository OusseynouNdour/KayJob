// src/app/services/recruteur.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Recruteur {
  id?: number;
  nomEntreprise: string;
  secteurActivite: string;
  adresseEntreprise: string;
  utilisateurId: number;
}

@Injectable({
  providedIn: 'root'
})
export class RecruteurService {
  private apiUrl = 'http://localhost:8080/api/public/recruteurs';

  constructor(private http: HttpClient) {}

  create(recruteur: Recruteur): Observable<Recruteur> {
    return this.http.post<Recruteur>(this.apiUrl, recruteur);
  }

  // Autres méthodes si nécessaires
  findAll(): Observable<Recruteur[]> {
    return this.http.get<Recruteur[]>(this.apiUrl);
  }
}
