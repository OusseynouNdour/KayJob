// src/main/webapp/app/services/user-context.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface UserContext {
  id: number;
  login: string;
  role: string;
  firstName: string;
  lastName: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserContextService {
  private userContextSubject = new BehaviorSubject<UserContext | null>(this.getStoredUserContext());
  public userContext$ = this.userContextSubject.asObservable();

  setUserContext(userContext: UserContext) {
    this.userContextSubject.next(userContext);
    localStorage.setItem('user_context', JSON.stringify(userContext));
  }

  private getStoredUserContext(): UserContext | null {
    const stored = localStorage.getItem('user_context');
    return stored ? JSON.parse(stored) : null;
  }

  getUserContext(): UserContext | null {
    return this.userContextSubject.value;
  }

  clearUserContext() {
    this.userContextSubject.next(null);
    localStorage.removeItem('user_context');
    localStorage.removeItem('access_token'); // Nettoyer aussi le token
  }

  getCurrentRole(): string | null {
    const context = this.getUserContext();
    return context ? context.role : null;
  }

  isCandidat(): boolean {
    return this.getCurrentRole() === 'CANDIDAT';
  }

  isRecruteur(): boolean {
    return this.getCurrentRole() === 'RECRUTEUR';
  }
}
