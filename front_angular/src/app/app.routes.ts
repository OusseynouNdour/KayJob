import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { AccueilComponent } from './accueil/accueil.component';
import { GeneralComponent } from './general/general.component';
import { RegisterComponent } from './register/register.component';
import { RecruteurComponent } from './recruteur/recruteur.component';
import { CandidatureComponent } from './candidature/candidature.component';

export const routes: Routes = [
  {path: '', component:GeneralComponent},
  {path: 'accueil', component: AccueilComponent},
  {path:'login', component:LoginComponent},
  {path:'register', component: RegisterComponent},
  {path: 'recruteur', component: RecruteurComponent},
  {path: 'candidature/:id', component: CandidatureComponent}
];
