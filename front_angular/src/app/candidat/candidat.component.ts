import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { OffreEmploiService } from '../offre-emplois.service';
import { AuthService } from '../auth.service';
import { OffreEmploi, Candidature, Candidat, Cv } from '../offre-emploi.model';

@Component({
  selector: 'app-candidat',
  templateUrl: './candidat.component.html',
  styleUrls: ['./candidat.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class CandidatComponent implements OnInit {
  offres: OffreEmploi[] = [];
  mesCandidatures: Candidature[] = [];
  currentCandidat: Candidat | null = null;
  monCv: Cv | null = null;
  currentTab: string = 'offres';

  constructor(
    private offreService: OffreEmploiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCurrentCandidat();
  }

  loadCurrentCandidat(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser && currentUser.id) {
      this.offreService.getCandidatByUserId(currentUser.id).subscribe({
        next: (candidat) => {
          this.currentCandidat = candidat;
          this.loadOffres();
          this.loadMesCandidatures();
          this.loadMonCv();
        }
      });
    }
  }

  loadOffres(): void {
    this.offreService.getOffresActives().subscribe({
      next: (offres) => this.offres = offres
    });
  }

  loadMesCandidatures(): void {
    if (this.currentCandidat?.id) {
      this.offreService.getCandidaturesByCandidat(this.currentCandidat.id).subscribe({
        next: (candidatures) => this.mesCandidatures = candidatures
      });
    }
  }

  loadMonCv(): void {
    if (this.currentCandidat?.id) {
      this.offreService.getCvByCandidatId(this.currentCandidat.id).subscribe({
        next: (cv) => this.monCv = cv
      });
    }
  }

  postuler(offre: OffreEmploi): void {
    if (this.currentCandidat) {
      const candidature: Candidature = {
        offreId: offre.id!,
        candidatId: this.currentCandidat.id!,
        datePostulation: new Date(),
        statut: 'EN_ATTENTE'
      };

      this.offreService.postuler(candidature).subscribe({
        next: () => {
          this.loadMesCandidatures();
          this.switchTab('mes-candidatures');
        }
      });
    }
  }

  switchTab(tabName: string): void {
    this.currentTab = tabName;
  }
}
