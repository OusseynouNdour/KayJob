// src/main/webapp/app/components/login/login.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';
import { UserContextService } from '../user-context.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [FormsModule, CommonModule]
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private userContextService: UserContextService,
    private router: Router
  ) {}

  goToRegister() {
    this.router.navigate(['/register']);
  }

  seConnecter(): void {
  if (!this.username || !this.password) {
    this.errorMessage = 'Veuillez entrer vos identifiants.';
    return;
  }

  this.isLoading = true;
  this.errorMessage = '';

  const credentials = {
    username: this.username,
    password: this.password
  };

  console.log(' Tentative de connexion avec:', credentials);

  // 1. Authentification JHipster
  this.authService.login(credentials).subscribe({
    next: (authResponse) => {
      console.log(' Authentification JHipster réussie', authResponse);
      console.log(' Token stocké:', localStorage.getItem('access_token'));

      // 2. Récupération de l'utilisateur depuis votre table utilisateur
      this.authService.getUtilisateurByJHipsterLogin(this.username).subscribe({
        next: (utilisateur) => {
          console.log(' Utilisateur récupéré:', utilisateur);

          if (utilisateur) {
            // 3. Sauvegarde du contexte utilisateur
            const userContext = {
              id: utilisateur.id,
              login: this.username,
              role: utilisateur.role,
              firstName: utilisateur.prenom,
              lastName: utilisateur.nom,
              email: utilisateur.email
            };

            console.log(' Contexte utilisateur:', userContext);
            this.userContextService.setUserContext(userContext);

            // 4. Redirection selon le rôle
            console.log(' Redirection vers:', utilisateur.role);
            this.redirectByRole(utilisateur.role);
          } else {
            console.log(' Utilisateur non trouvé dans la table utilisateur');
            this.errorMessage = 'Utilisateur non trouvé';
          }
          this.isLoading = false;
        },
        error: (error) => {
          console.error(' Erreur récupération utilisateur', error);
          this.errorMessage = 'Erreur lors de la récupération du profil';
          this.isLoading = false;
        }
      });
    },
    error: (error) => {
      console.error(' Erreur authentification JHipster', error);
      this.errorMessage = 'Identifiants incorrects';
      this.isLoading = false;
    }
  });
}

private redirectByRole(role: string): void {
  console.log(' Redirection en cours pour le rôle:', role);

  switch (role) {
    case 'CANDIDAT':
      console.log(' Redirection vers /candidat/dashboard');
      this.router.navigate(['/accueil']);
      break;
    case 'RECRUTEUR':
      console.log(' Redirection vers /recruteur');
      this.router.navigate(['/recruteur']);
      break;
    default:
      console.log(' Redirection vers /accueil (rôle inconnu)');
      this.router.navigate(['/accueil']);
      break;
  }

  console.log(' Redirection effectuée');
}
}
