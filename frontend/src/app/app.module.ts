import { NgModule } from '@angular/core';
import { NgChartsModule } from 'ng2-charts';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; 
import { RouterModule } from '@angular/router';   // <-- ajouté
import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { HomeComponent } from './features/home/home.component';
import { ForgotPasswordComponent } from './features/auth/pages/forgot-password/forgot-password.component';
import { LoginComponent } from './features/auth/pages/login/login.component';
import { RegisterComponent } from './features/auth/pages/register/register.component';
import { AvocatInterfaceComponent } from './avocat-interface/avocat-interface.component';
import { RegisterAvocatComponent } from './register-avocat/register-avocat.component';
import { RegisterPersonelJuridiqueComponent } from './register-personel-juridique/register-personel-juridique.component';
import { NavClassicComponent } from './nav-classic/nav-classic.component';
import { SidbarGeneralComponent } from './sidbar-general/sidbar-general.component';
import { SpinnerComponent } from './spinner/spinner.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { ListeUtilisateursComponent } from './liste-utilisateurs/liste-utilisateurs.component';
import { SendEmailComponent } from './send-email/send-email.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { ChatbotJuridiqueComponent } from './chatbot-juridique/chatbot-juridique.component';
import { InfoJurediqueComponent } from './info-juredique/info-juredique.component';
import { AddAffaireComponent } from './add-affaire/add-affaire.component';
import { ConsultantJuridiqueInterfaceComponent } from './consultant-juridique-interface/consultant-juridique-interface.component';
import { ListeRolesComponent } from './liste-roles/liste-roles.component';
import { ListAffairesComponent } from './list-affaires/list-affaires.component';
import { ContratComponent } from './contrat/contrat.component';
import { NotificationsComponent } from './notifications/notifications.component';
import { IngoJurediqueComponent } from './ingo-juredique/ingo-juredique.component';
import { ContratPdfComponent } from './contrat-pdf/contrat-pdf.component';
import { MesAffairesListeComponent } from './mes-affaires-liste/mes-affaires-liste.component';
import { TribunalComponent } from './tribunal/tribunal.component';
import { TribunalListComponent } from './tribunal-list/tribunal-list.component';
import { RechercheAffaireComponent } from './recherche-affaire/recherche-affaire.component';
import { SaisieAffaireComponent } from './saisie-affaire/saisie-affaire.component';
import { ConsignationAffaireComponent } from './consignation-affaire/consignation-affaire.component';
import { AjouterDossierComponent } from './ajouter-dossier/ajouter-dossier.component';
import { PayerConsignationComponent } from './payer-consignation/payer-consignation.component';
import { PayerSaisieComponent } from './payer-saisie/payer-saisie.component';
import { FactureComponent } from './facture/facture.component';
import { ChartComponent } from './chart/chart.component';
import { ListAvocatsComponent } from './list-avocats/list-avocats.component';
import { DossiersComponent } from './dossiers/dossiers.component';
import { DossierDetailComponent } from './dossier-detail/dossier-detail.component';
import { NewPasswordComponent } from './features/auth/pages/new-password/new-password.component';
import { AffaireJugementComponent } from './affaire-jugement/affaire-jugement.component';
@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ForgotPasswordComponent,
    LoginComponent,
    RegisterComponent,
    AvocatInterfaceComponent,
    RegisterAvocatComponent,
    RegisterPersonelJuridiqueComponent,
    NavClassicComponent,
    SidbarGeneralComponent,
    SpinnerComponent,
    AdminDashboardComponent,
    ListeUtilisateursComponent,
    SendEmailComponent,
    StatisticsComponent,
    ChatbotJuridiqueComponent,
    InfoJurediqueComponent,
    AddAffaireComponent,
    ConsultantJuridiqueInterfaceComponent,
    ListeRolesComponent,
    ListAffairesComponent,
    ContratComponent,
    NotificationsComponent,
    IngoJurediqueComponent,
    ContratPdfComponent,
    MesAffairesListeComponent,
    TribunalComponent,
    TribunalListComponent,
    RechercheAffaireComponent,
    SaisieAffaireComponent,
    ConsignationAffaireComponent,
    AjouterDossierComponent,
    PayerConsignationComponent,
    PayerSaisieComponent,
    FactureComponent,
    ChartComponent,
    ListAvocatsComponent,
    DossiersComponent,
    DossierDetailComponent,
    NewPasswordComponent,
    AffaireJugementComponent
  ],
  imports: [
   BrowserModule,
  AppRoutingModule,
  FormsModule,
  ReactiveFormsModule,   // 👈 AJOUT ICI
  HttpClientModule,
  RouterModule ,
  NgChartsModule   // <-- impératif pour routerLink
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }