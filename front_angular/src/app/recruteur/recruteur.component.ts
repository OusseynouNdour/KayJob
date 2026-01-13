import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { OffreEmploi, Candidature } from '../offre-emploi.model';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { OffreEmploiService } from '../offre-emplois.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-recruteur',
  templateUrl: './recruteur.component.html',
  styleUrls: ['./recruteur.component.css'],
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe, DatePipe]
})
export class RecruteurComponent implements OnInit {
  offres: OffreEmploi[] = [];
  candidatures: Candidature[] = [];
  selectedOffre: OffreEmploi | null = null;
  offreForm: FormGroup;
  isEditing = false;
  currentTab: string = 'offres';

  typesContrat = ['CDI', 'CDD', 'Stage'];
  postes = ['Développeur', 'Administrateur BD', 'Analyste', 'Designer', 'Chef de projet'];

  constructor(private fb: FormBuilder,
    private offreemplois: OffreEmploiService,
    private authservice: AuthService) {
    this.offreForm = this.createOffreForm();
  }

  ngOnInit(): void {
    this.loadOffres();
    this.loadCandidatures();
  }

  createOffreForm(): FormGroup {
    return this.fb.group({
      titre: ['', Validators.required],
      description: ['', Validators.required],
      typeContrat: ['', Validators.required],
      localisation: ['', Validators.required],
      salaireMin: [''],
      salaireMax: [''],
      dateExpiration: ['', Validators.required]
    });
  }

  loadOffres(): void {
    const recruteurId = this.authservice.getCurrentUser();
    this.offreemplois.getOffreById(recruteurId);
  }

  loadCandidatures(): void {
    // Données de test - À remplacer par l'API
    this.candidatures = [];
  }

creerOffre(): void {
  if (this.offreForm.valid) {
    const formValue = this.offreForm.value;

    const nouvelleOffre: OffreEmploi = {
      titre: formValue.titre,
      description: formValue.description,
      salaireMax: formValue.salaireMax,
      salaireMin: formValue.salaireMin,
      datePublication: new Date(),
      estActive: true,
      recruteurId: formValue.recruteurId, // À remplacer par l'ID du recruteur connecté
      typeContratId: this.getTypeContratId(formValue.typeContrat), // Convertir le string en ID
      localisationId: formValue.localisationId  // À adapter selon la sélection
    };

    console.log('Données envoyées:', nouvelleOffre); // Pour debug

    this.offreemplois.createOffre(nouvelleOffre).subscribe({
      next: (response) => {
        console.log('Offre créée:', response);
        this.offreForm.reset();
        this.switchTab('offres');
        alert('Offre créée avec succès!');
      },
      error: (error) => {
        console.error('Erreur création offre:', error);
        alert('Erreur lors de la création de l\'offre');
      }
    });
  }
}

// Méthode pour convertir le type de contrat en ID
private getTypeContratId(typeContrat: string): number {
  const types = {
    'CDI': 1,
    'CDD': 2,
    'Freelance': 3
    // Ajoute les mappings selon ta base de données
  };
  return types[typeContrat as keyof typeof types] || 1;
}

  modifierOffre(offre: OffreEmploi): void {
    this.selectedOffre = offre;
    this.isEditing = true;
    this.offreForm.patchValue({
      titre: offre.titre,
      description: offre.description,
      typeContrat: offre.typeContratId,
      localisation: offre.localisationId,
      salaireMin: offre.salaireMin,
      salaireMax: offre.salaireMax,
      dateExpiration: this.formatDateForInput(offre.dateExpiration)
    });
    this.switchTab('nouvelle-offre');
  }

  updateOffre(): void {
    if (this.offreForm.valid && this.selectedOffre) {
      const offreModifiee: OffreEmploi = {
        ...this.selectedOffre,
        ...this.offreForm.value,
        typeContratId: this.offreForm.value.typeContrat,
        localisationId: this.offreForm.value.localisation
      };

      const index = this.offres.findIndex(o => o.id === offreModifiee.id);
      if (index !== -1) {
        this.offres[index] = offreModifiee;
      }

      this.annulerModification();
      this.switchTab('offres');
      alert('Offre modifiée avec succès!');
    }
  }

  supprimerOffre(offreId: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette offre ?')) {
      this.offres = this.offres.filter(o => o.id !== offreId);
      alert('Offre supprimée avec succès!');
    }
  }

  desactiverOffre(offreId: number): void {
    const offre = this.offres.find(o => o.id === offreId);
    if (offre) {
      offre.estActive = false;
      alert('Offre désactivée!');
    }
  }

  activerOffre(offreId: number): void {
    const offre = this.offres.find(o => o.id === offreId);
    if (offre) {
      offre.estActive = true;
      alert('Offre activée!');
    }
  }

  annulerModification(): void {
    this.isEditing = false;
    this.selectedOffre = null;
    this.offreForm.reset();
  }

  switchTab(tabName: string): void {
    this.currentTab = tabName;
    if (tabName === 'nouvelle-offre') {
      this.annulerModification();
    }
  }

  getCandidaturesParOffre(offreId: number): Candidature[] {
    return this.candidatures.filter(c => c.offreId === offreId);
  }

  getTitreOffre(offreId: number): string {
    const offre = this.offres.find(o => o.id === offreId);
    return offre ? offre.titre : 'Offre inconnue';
  }

  getBadgeClass(statut: boolean): string {
    return statut ? "bg-success" : "bg-secondary";
  }

  getStatutText(statut: string): string {
    const texts: { [key: string]: string } = {
      'EN_ATTENTE': 'En attente',
      'EN_COURS': 'En cours',
      'ACCEPTEE': 'Acceptée',
      'REFUSEE': 'Refusée'
    };
    return texts[statut] || statut;
  }

  private formatDateForInput(date?: Date): string {
    if (!date) return '';
    return new Date(date).toISOString().split('T')[0];
  }
}
