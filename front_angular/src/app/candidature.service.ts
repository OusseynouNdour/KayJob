import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CandidatureService {
  private apiUrl = '/api/public/candidatures';

  constructor(private http: HttpClient) {}

  createCandidature(candidature: any): Observable<any> {
    return this.http.post(this.apiUrl, candidature);
  }

  getCandidaturesByCandidat(candidatId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/candidat/${candidatId}`);
  }
}
