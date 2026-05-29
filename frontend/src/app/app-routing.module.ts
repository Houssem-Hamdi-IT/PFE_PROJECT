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

// Admin
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { ListeUtilisateursComponent } from './liste-utilisateurs/liste-utilisateurs.component';
import { RegisterAvocatComponent } from './register-avocat/register-avocat.component';
import { RegisterPersonelJuridiqueComponent } from './register-personel-juridique/register-personel-juridique.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { ListeRolesComponent } from './liste-roles/liste-roles.component';

// Autres pages
import { ListAffairesComponent } from './list-affaires/list-affaires.component';
import { ContratComponent } from './contrat/contrat.component';
import { ContratPdfComponent } from './contrat-pdf/contrat-pdf.component';// ✅ AJOUT IMPORTANT
import { IngoJurediqueComponent } from './ingo-juredique/ingo-juredique.component';
import { MesAffairesListeComponent } from './mes-affaires-liste/mes-affaires-liste.component';
import { TribunalComponent } from './tribunal/tribunal.component';
import { TribunalListComponent } from './tribunal-list/tribunal-list.component';
import { RechercheAffaireComponent } from './recherche-affaire/recherche-affaire.component';
import { SaisieAffaireComponent } from './saisie-affaire/saisie-affaire.component';
import { ConsignationAffaireComponent } from './consignation-affaire/consignation-affaire.component';
import { ChatbotJuridiqueComponent } from './chatbot-juridique/chatbot-juridique.component';
import { AjouterDossierComponent } from './ajouter-dossier/ajouter-dossier.component';
import { PayerConsignationComponent } from './payer-consignation/payer-consignation.component';
import { PaiementSaisieService } from './core/services/paiement-saisie..service';
import { PayerSaisieComponent } from './payer-saisie/payer-saisie.component';
import { FactureComponent } from './facture/facture.component';
import { ListAvocatsComponent } from './list-avocats/list-avocats.component';
import { DossiersComponent } from './dossiers/dossiers.component';
import { DossierDetailComponent } from './dossier-detail/dossier-detail.component';
import { NewPasswordComponent } from './features/auth/pages/new-password/new-password.component';
import { AffaireJugementComponent } from './affaire-jugement/affaire-jugement.component';

const routes: Routes = [

  // =====================
  // ROUTES PUBLIQUES
  // =====================
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
    { path: 'reset-password/:token', component: NewPasswordComponent },

    


  // =====================
  // INTERFACES
  // =====================
  
  { 
    path: 'avocat-interface',
    component: AvocatInterfaceComponent,
    children: [
      { path: '', component: IngoJurediqueComponent },
      { path: 'Pdfs', component: ContratPdfComponent },
      {path:'Mes-Affaires',component:MesAffairesListeComponent},
      {path:'chatbot',component:ChatbotJuridiqueComponent},
      {path:'ajouter-dossier',component:AjouterDossierComponent},
      {path:'paiement-consignation', component:PayerConsignationComponent},
      {path:'paiement-saisie', component:PayerSaisieComponent},
      {path:'factures',component:FactureComponent},
       // ✅ CONTRATS DANS AVOCAT
    ]
  },

  { path: 'consultant-juridique-interface', component: ConsultantJuridiqueInterfaceComponent },

  // =====================
  // AUTRES PAGES
  // =====================
  { path: 'register-avocat', component: RegisterAvocatComponent },
  { path: 'register-consultant', component: RegisterPersonelJuridiqueComponent },

  { path: 'list-affaires', component: ListAffairesComponent },
  { path: 'contrat', component: ContratComponent },
  {path:'recherche-affaire',component: RechercheAffaireComponent},
  {path:'saisie-affaire',component:SaisieAffaireComponent},
  {path:'consignation-affaire',component:ConsignationAffaireComponent},
  {path:'avocats', component: ListAvocatsComponent},
  {path:'dossiers',component:DossiersComponent},
  {path: 'dossier/:id', component: DossierDetailComponent},
  {path:'affaire-jugement',component:AffaireJugementComponent},

  // =====================
  // ADMIN DASHBOARD
  // =====================
  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent,
    children: [
      { path: '', component: StatisticsComponent },
      { path: 'liste-utilisateurs', component: ListeUtilisateursComponent },
      { path: 'liste-roles', component: ListeRolesComponent },
      { path: 'liste-tribunaux', component: TribunalListComponent },
    ]
  },

  // =====================
  // FALLBACK
  // =====================
  { path: '**', redirectTo: '', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }