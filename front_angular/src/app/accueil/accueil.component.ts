import { Component, AfterViewInit, ElementRef, Renderer2 } from '@angular/core';
import { OffresRecentesComponent } from './offres-recentes/offres-recentes.component';
import { CommonModule } from '@angular/common';
import { Recruteur,OffreEmploi,TypeContrat, Localisation } from '../offre-emploi.model';
import { FormBuilder,FormGroup, ReactiveFormsModule } from '@angular/forms';
import { OffreEmploiService } from '../offre-emplois.service';

@Component({
  selector: 'app-accueil',
  imports: [OffresRecentesComponent, CommonModule, ReactiveFormsModule],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.css',
})
export class AccueilComponent {

  offres: OffreEmploi[] = [];
  offresFiltrees: OffreEmploi[] = [];
  recruteurs: Recruteur[] = [];
  isLoading = true;
  searchForm: FormGroup;
  typesContrat: TypeContrat[] = [];
  localisations: Localisation[] = [];

  constructor(
    private offreService: OffreEmploiService,
    private fb: FormBuilder){
      this.searchForm = this.createSearchForm();
    }

    createSearchForm(): FormGroup {
    return this.fb.group({
      searchText: [''],
      typeContratId: [''],
      localisationId: [''],
      salaireMin: ['']
    });
  }

  ngAfterViewInit(): void {
    const options = {
      threshold: 0.1
    };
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



}
