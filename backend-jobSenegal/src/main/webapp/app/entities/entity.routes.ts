import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'authority',
    data: { pageTitle: 'jobSenegaApp.adminAuthority.home.title' },
    loadChildren: () => import('./admin/authority/authority.routes'),
  },
  {
    path: 'utilisateur',
    data: { pageTitle: 'jobSenegaApp.utilisateur.home.title' },
    loadChildren: () => import('./utilisateur/utilisateur.routes'),
  },
  {
    path: 'candidat',
    data: { pageTitle: 'jobSenegaApp.candidat.home.title' },
    loadChildren: () => import('./candidat/candidat.routes'),
  },
  {
    path: 'recruteur',
    data: { pageTitle: 'jobSenegaApp.recruteur.home.title' },
    loadChildren: () => import('./recruteur/recruteur.routes'),
  },
  {
    path: 'cv',
    data: { pageTitle: 'jobSenegaApp.cV.home.title' },
    loadChildren: () => import('./cv/cv.routes'),
  },
  {
    path: 'offre-emploi',
    data: { pageTitle: 'jobSenegaApp.offreEmploi.home.title' },
    loadChildren: () => import('./offre-emploi/offre-emploi.routes'),
  },
  {
    path: 'candidature',
    data: { pageTitle: 'jobSenegaApp.candidature.home.title' },
    loadChildren: () => import('./candidature/candidature.routes'),
  },
  {
    path: 'type-contrat',
    data: { pageTitle: 'jobSenegaApp.typeContrat.home.title' },
    loadChildren: () => import('./type-contrat/type-contrat.routes'),
  },
  {
    path: 'localisation',
    data: { pageTitle: 'jobSenegaApp.localisation.home.title' },
    loadChildren: () => import('./localisation/localisation.routes'),
  },
  /* jhipster-needle-add-entity-route - JHipster will add entity modules routes here */
];

export default routes;
