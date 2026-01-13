import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { UtilisateurService, Utilisateur } from '../utilisateur.service';
import { RecruteurService, Recruteur } from '../recruteur.service';
import { CandidatService, Candidat } from '../candidat.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
  standalone: true
})
export class RegisterComponent {
// Données pour jhi_user (JHipster)
  login: string = '';
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  password: string = '';

  // Données pour utilisateur (votre table)
  telephone: string = '';
  role: string = '';

  // Données spécifiques pour Candidat
  dateNaissance: string = '';
  niveauEtude: string = '';
  competences: string = '';

  // Données spécifiques pour Recruteur
  nomEntreprise: string = '';
  secteurActivite: string = '';
  adresseEntreprise: string = '';

  isLoading: boolean = false;

  constructor(
    private authService: AuthService,
    private utilisateurService: UtilisateurService,
    private candidatService: CandidatService,
    private recruteurService: RecruteurService,
    private router: Router
  ) {}

  goToLogin() {
    this.router.navigate(['/login']);
  }

  onRoleChange() {
    // Réinitialiser les champs spécifiques quand le rôle change
    this.dateNaissance = '';
    this.niveauEtude = '';
    this.competences = '';
    this.nomEntreprise = '';
    this.secteurActivite = '';
    this.adresseEntreprise = '';
  }

  sInscrire() {
    this.isLoading = true;

    // 1. Créer l'utilisateur JHipster
    const jhipsterUser = {
      login: this.login,
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      password: this.password,
      activated: true,
      langKey: 'fr'
    };

    this.authService.register(jhipsterUser).subscribe({
      next: (response) => {
        // 2. Après création réussie dans jhi_user, créer l'utilisateur dans votre table
        this.creerUtilisateurPersonnalise();
      },
      error: (error) => {
        console.error('Erreur lors de l\'inscription JHipster', error);
        this.isLoading = false;
      }
    });
  }

  creerUtilisateurPersonnalise() {
    const utilisateurData: Utilisateur = {
      nom: this.lastName,
      prenom: this.firstName,
      email: this.email,
      telephone: this.telephone,
      password: this.password,
      dateInscription: new Date().toISOString(),
      actif: true,
      role: this.role,
      login: this.login
    };

    this.utilisateurService.create(utilisateurData).subscribe({
      next: (utilisateurResponse: any) => {
        // 3. Créer le profil spécifique (Candidat ou Recruteur)
        this.creerProfilUtilisateur(utilisateurResponse.id);
      },
      error: (error) => {
        console.error('Erreur lors de la création utilisateur personnalisé', error);
        this.isLoading = false;
      }
    });
  }

  creerProfilUtilisateur(utilisateurId: number) {
    if (this.role === 'CANDIDAT') {
      const candidatData: Candidat = {
        dateNaissance: this.dateNaissance,
        niveauEtude: this.niveauEtude,
        competences: this.competences,
        utilisateurId: utilisateurId
      };

      this.candidatService.create(candidatData).subscribe({
        next: (response) => {
          console.log('Candidat créé avec succès');
          this.isLoading = false;
          this.router.navigate(['/login']);
        },
        error: (error) => {
          console.error('Erreur lors de la création du candidat', error);
          this.isLoading = false;
        }
      });
    } else if (this.role === 'RECRUTEUR') {
      const recruteurData: Recruteur = {
        nomEntreprise: this.nomEntreprise,
        secteurActivite: this.secteurActivite,
        adresseEntreprise: this.adresseEntreprise,
        utilisateurId: utilisateurId
      };

      this.recruteurService.create(recruteurData).subscribe({
        next: (response) => {
          console.log('Recruteur créé avec succès');
          this.isLoading = false;
          this.router.navigate(['/login']);
        },
        error: (error) => {
          console.error('Erreur lors de la création du recruteur', error);
          this.isLoading = false;
        }
      });
    }
  }
}
