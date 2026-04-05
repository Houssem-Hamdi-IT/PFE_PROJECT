import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Pages publiques
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/auth/pages/login/login.component';
import { RegisterComponent } from './features/auth/pages/register/register.component';
import { ForgotPasswordComponent } from './features/auth/pages/forgot-password/forgot-password.component';

// Interfaces
import { AvocatInterfaceComponent } from './avocat-interface/avocat-interface.component';
import { ConsultantJuridiqueInterfaceComponent } from './consultant-juridique-interface/consultant-juridique-interface.component';

// Dashboard Admin et composants enfants
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { ListeUtilisateursComponent } from './liste-utilisateurs/liste-utilisateurs.component';
import { RegisterAvocatComponent } from './register-avocat/register-avocat.component';
import { RegisterPersonelJuridiqueComponent } from './register-personel-juridique/register-personel-juridique.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { ListeRolesComponent } from './liste-roles/liste-roles.component';
import { ListAffairesComponent } from './list-affaires/list-affaires.component';
import { ContratComponent } from './contrat/contrat.component';
// Ajoute ici d'autres composants enfants si besoin, ex: AddRoleComponent, ListAvocatsComponent

const routes: Routes = [
  // Routes publiques
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'avocat-interface', component: AvocatInterfaceComponent },
  { path: 'consultant-juridique-interface', component: ConsultantJuridiqueInterfaceComponent },
  { path: 'register-avocat', component: RegisterAvocatComponent },
  { path: 'register-consultant', component: RegisterPersonelJuridiqueComponent },
 { path: 'list-affaires', component: ListAffairesComponent},
{ path: 'contrat', component: ContratComponent },
  // Dashboard admin avec routes enfants
 {
  path: 'admin-dashboard',
  component: AdminDashboardComponent,
  children: [
    { path: '', component: StatisticsComponent }, // page par défaut
    { path: 'liste-utilisateurs', component: ListeUtilisateursComponent },
    { path: 'liste-roles', component: ListeRolesComponent },
   // { path: 'add-role', component: AddRoleComponent }, // si existant
    //{ path: 'list-avocats', component: ListAvocatsComponent }, // si existant
    //{ path: 'liste-tribunaux', component: ListeTribunauxComponent } // si existant
  ]
},

  // Redirection pour toutes les routes inconnues
  { path: '**', redirectTo: '', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }