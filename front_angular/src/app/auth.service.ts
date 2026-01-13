import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { map , switchMap} from 'rxjs/operators';
import { UserContextService } from './user-context.service';

export interface Utilisateur {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  password: string;
  dateInscription: string;
  actif: boolean;
  role: string; // 'CANDIDAT' ou 'RECRUTEUR'
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authUrl = 'http://localhost:8080/api/authenticate';
  private registerUrl = 'http://localhost:8080/api/register';
  private utilisateurUrl = 'http://localhost:8080/api/utilisateurs';
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router, private userContextService: UserContextService) {}

  login(credentials: { username: string; password: string }) {
    return this.http.post(this.authUrl, credentials).pipe(
      tap((response: any) => {
        localStorage.setItem('access_token', response.id_token);
      })
    );
  }

  register(data: {
    login: string;
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    langKey?: string;
  }) {
    return this.http.post(this.registerUrl, data);
  }

  logout() {
    localStorage.removeItem('access_token');
    this.userContextService.clearUserContext();
    this.router.navigate(['/']);
  }



  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  getUtilisateurs(): Observable<Utilisateur[]> {
    return this.http.get<Utilisateur[]>(this.utilisateurUrl);
  }

  getUtilisateurByJHipsterLogin(login: string): Observable<Utilisateur | null> {
  console.log(' Recherche utilisateur par login JHipster:', login);

  // D'abord, récupérer l'email via l'API account de JHipster
  return this.http.get<any>('http://localhost:8080/api/account').pipe(
    switchMap((accountInfo) => {
      const email = accountInfo.email;
      console.log(' Email JHipster récupéré:', email);

      // Maintenant chercher dans votre table par email
      return this.getUtilisateurs().pipe(
        map(utilisateurs => {
          const utilisateur = utilisateurs.find(u => u.email === email);
          console.log(' Utilisateurs disponibles:', utilisateurs);
          console.log(' Utilisateur correspondant:', utilisateur);
          return utilisateur || null;
        })
      );
    }),
    catchError(error => {
      console.error(' Erreur récupération account JHipster:', error);
      return of(null);
    })
    );
  }

getUtilisateurByEmail(email: string): Observable<Utilisateur | null> {
  return this.getUtilisateurs().pipe(
    map(utilisateurs => utilisateurs.find(u => u.email === email) || null)
  );
}

getCurrentUser(): any {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return !!this.currentUserSubject.value;
  }

  isRecruteur(): boolean {
    const user = this.getCurrentUser();
    return user && user.role === 'RECRUTEUR';
  }

  isCandidat(): boolean {
    const user = this.getCurrentUser();
    return user && user.role === 'CANDIDAT';
  }
}
