import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; 
import { RouterModule } from '@angular/router';   // <-- ajouté
import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule, provideHttpClient } from '@angular/common/http';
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
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { withInterceptors } from '@angular/common/http';
import { AuthService } from './core/services/auth.service';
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
    ContratComponent
  ],
  imports: [
   BrowserModule,
  AppRoutingModule,
  FormsModule,
  ReactiveFormsModule,   // 👈 AJOUT ICI
  HttpClientModule,
  RouterModule    // <-- impératif pour routerLink
  ],
  providers: [
    provideHttpClient(
      withInterceptors([
        authInterceptor
      ])
    )
    , AuthService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }