import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CandidatureService } from '../candidature.service';
import { OffreEmploiService } from '../offre-emplois.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-candidature',
  templateUrl: './candidature.component.html',
  styleUrls: ['./candidature.component.css'],
  imports: [RouterLink,FormsModule, ReactiveFormsModule, CommonModule]
})
export class CandidatureComponent implements OnInit {
  candidatureForm: FormGroup;
  offre: any;
  candidat: any;
  isLoading = false;
  showConfirmation = false;
  offreId: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private candidatureService: CandidatureService,
    private offreService: OffreEmploiService
  ) {
    this.candidatureForm = this.fb.group({
      lettreMotivation: ['', [Validators.required, Validators.minLength(50)]],
      disponibilite: ['IMMEDIATE'],
      pretentionSalariale: [''],
      consentement: [false, Validators.requiredTrue]
    });

    this.offreId = +this.route.snapshot.paramMap.get('id')!;
  }

  ngOnInit(): void {
    // const offreId = this.route.snapshot.paramMap.get('id');

    if (this.offreId) {
      this.loadOffre(this.offreId);
    }
    this.loadCandidatInfo();
  }

  loadOffre(offreId: number): void {
    this.offreService.getOffreById(offreId).subscribe({
      next: (offre) => {
        this.offre = offre;
      },
      error: (error) => {
        console.error('Erreur chargement offre:', error);
        this.router.navigate(['/offres']);
      }
    });
  }

  loadCandidatInfo(): void {
    // Récupérer les infos du candidat connecté
    this.candidat = {
      id: 1, // À remplacer par l'ID du candidat connecté
      nom: 'Diallo',
      prenom: 'Moussa',
      cv: 'cv-moussa-diallo.pdf'
    };
  }

  postuler(): void {
    if (this.candidatureForm.valid && this.offre && this.candidat) {
      this.isLoading = true;

      const candidatureData = {
        lettreMotivation: this.candidatureForm.value.lettreMotivation,
        datePostulation: new Date(),
        statut: 'EN_ATTENTE',
        candidatId: this.candidat.id,
        offreId: this.offre.id
      };

      this.candidatureService.createCandidature(candidatureData).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.showConfirmation = true;
          // Redirection automatique après 5 secondes
          setTimeout(() => {
            this.router.navigate(['/mes-candidatures']);
          }, 5000);
        },
        error: (error) => {
          console.error('Erreur lors de la candidature:', error);
          this.isLoading = false;
          alert('Erreur lors de l\'envoi de votre candidature');
        }
      });
    }
  }

  modifierCV(): void {
    // Logique pour modifier le CV
    alert('Fonctionnalité de modification du CV à implémenter');
  }
}
