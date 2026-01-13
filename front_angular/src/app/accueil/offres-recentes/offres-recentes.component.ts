import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { OffreEmploiService } from '../../offre-emplois.service';
import { OffreEmploi, TypeContrat, Localisation, Recruteur } from '../../offre-emploi.model';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-offres-recentes',
  templateUrl: './offres-recentes.component.html',
  styleUrls: ['./offres-recentes.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatePipe]
})
export class OffresRecentesComponent implements OnInit {
  offres: OffreEmploi[] = [];
  offresFiltrees: OffreEmploi[] = [];
  recruteurs: Recruteur[] = [];
  isLoading = true;
  searchForm: FormGroup;
  offreId: number;

  typesContrat: TypeContrat[] = [];
  localisations: Localisation[] = [];

  constructor(
    private offreService: OffreEmploiService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.searchForm = this.createSearchForm();
    this.offreId = 0;
  }

  ngOnInit(): void {
    this.loadTypesContrat();
    this.loadLocalisations();
    this.loadRecruteurs();
    this.loadOffres();
    this.setupFormListeners();
  }

  createSearchForm(): FormGroup {
    return this.fb.group({
      searchText: [''],
      typeContratId: [''],
      localisationId: [''],
      salaireMin: ['']
    });
  }

  loadTypesContrat(): void {
    this.offreService.getTypesContrat().subscribe({
      next: (types) => {
        this.typesContrat = types;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des types de contrat:', error);
        this.typesContrat = [
          { id: 1, libelle: 'CDI' },
          { id: 2, libelle: 'CDD' },
          { id: 3, libelle: 'Stage' },
          { id: 4, libelle: 'Freelance' }
        ];
      }
    });
  }

  loadLocalisations(): void {
    this.offreService.getLocalisations().subscribe({
      next: (localisations) => {
        this.localisations = localisations;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des localisations:', error);
        // CORRECTION : Supprimer 'pays' qui n'existe pas
        this.localisations = [
          { id: 1, ville: 'Dakar', region: 'Dakar' },
          { id: 2, ville: 'Thiès', region: 'Thiès' },
          { id: 3, ville: 'Saint-Louis', region: 'Saint-Louis' },
          { id: 4, ville: 'Ziguinchor', region: 'Ziguinchor' }
        ];
      }
    });
  }

  loadRecruteurs(): void {
    this.offreService.getRecruteurs().subscribe({
      next: (recruteurs) => {
        this.recruteurs = recruteurs;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des recruteurs:', error);
        this.recruteurs = [
          {
            id: 1,
            nomEntreprise: 'TechSenegal SARL',
            secteurActivite: 'Technologie',
            adresseEntreprise: 'Dakar Plateau',
            utilisateurId: 1
          }
        ];
      }
    });
  }

  loadOffres(): void {
    this.isLoading = true;
    this.offreService.getOffresActives().subscribe({
      next: (offres) => {
        this.offres = offres;
        this.offresFiltrees = offres;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des offres:', error);
        this.isLoading = false;
        this.loadMockData();
      }
    });
  }

  setupFormListeners(): void {
    this.searchForm.valueChanges.subscribe(filters => {
      this.applyFilters(filters);
    });
  }

  applyFilters(filters: any): void {
    let filteredOffres = [...this.offres];

    if (filters.typeContratId) {
      filteredOffres = filteredOffres.filter(offre =>
        offre.typeContratId == filters.typeContratId
      );
    }

    if (filters.localisationId) {
      filteredOffres = filteredOffres.filter(offre =>
        offre.localisationId == filters.localisationId
      );
    }

    if (filters.salaireMin) {
      filteredOffres = filteredOffres.filter(offre =>
        offre.salaireMin && offre.salaireMin >= filters.salaireMin
      );
    }

    if (filters.searchText) {
      const searchText = filters.searchText.toLowerCase();
      filteredOffres = filteredOffres.filter(offre =>
        offre.titre.toLowerCase().includes(searchText) ||
        offre.description.toLowerCase().includes(searchText) ||
        this.getNomEntreprise(offre).toLowerCase().includes(searchText)
      );
    }

    this.offresFiltrees = filteredOffres;
  }

  // CORRECTION : Gestion des dates potentiellement undefined
  getDateRelative(date: Date | undefined): string {
    if (!date) return 'Date non spécifiée';

    const now = new Date();
    const publicationDate = new Date(date);
    const diffTime = Math.abs(now.getTime() - publicationDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Publié aujourd\'hui';
    if (diffDays === 2) return 'Publié hier';
    if (diffDays < 7) return `Publié il y a ${diffDays - 1} jours`;
    if (diffDays < 30) return `Publié il y a ${Math.floor(diffDays / 7)} semaines`;
    return `Publié le ${publicationDate.toLocaleDateString('fr-FR')}`;
  }

  getLibelleTypeContrat(typeContratId: number): string {
    const type = this.typesContrat.find(t => t.id === typeContratId);
    return type ? type.libelle : 'Non spécifié';
  }

  getLibelleLocalisation(localisationId: number): string {
    const loc = this.localisations.find(l => l.id === localisationId);
    return loc ? `${loc.ville}` : 'Non spécifié';
  }

  // CORRECTION : Gestion des salaires potentiellement undefined
  getSalaireDisplay(offre: OffreEmploi): string {
    if (offre.salaireMin && offre.salaireMax) {
      return `${offre.salaireMin.toLocaleString()} - ${offre.salaireMax.toLocaleString()} XOF`;
    } else if (offre.salaireMin) {
      return `À partir de ${offre.salaireMin.toLocaleString()} XOF`;
    } else if (offre.salaireMax) {
      return `Jusqu'à ${offre.salaireMax.toLocaleString()} XOF`;
    }
    return 'Salaire non spécifié';
  }

  getNomEntreprise(offre: OffreEmploi): string {
    if (offre.recruteur) {
      return offre.recruteur.nomEntreprise || 'Entreprise non spécifiée';
    }

    const recruteur = this.recruteurs.find(r => r.id === offre.recruteurId);
    return recruteur?.nomEntreprise || 'Entreprise non spécifiée';
  }

  postuler(offre: OffreEmploi): void {
    this.router.navigate(['/candidature', offre.id]);
  }

  private loadMockData(): void {
    this.offres = [
      {
        id: 1,
        titre: 'Développeur Full Stack Angular/Spring',
        description: 'Nous recherchons un développeur full stack pour rejoindre notre équipe dynamique.',
        datePublication: new Date('2024-01-10'),
        dateExpiration: new Date('2024-02-28'),
        salaireMin: 500000,
        salaireMax: 800000,
        estActive: true,
        recruteurId: 1,
        typeContratId: 1,
        localisationId: 1,
        recruteur: {
          id: 1,
          nomEntreprise: 'TechSenegal SARL',
          secteurActivite: 'Technologie',
          adresseEntreprise: 'Dakar Plateau',
          utilisateurId: 1
        }
      }
    ];
    this.offresFiltrees = this.offres;
  }
}
