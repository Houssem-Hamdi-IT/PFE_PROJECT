import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/auth/pages/login/login.component';
import { RegisterComponent } from './features/auth/pages/register/register.component';
import { ForgotPasswordComponent } from './features/auth/pages/forgot-password/forgot-password.component';
import { AvocatInterfaceComponent } from './avocat-interface/avocat-interface.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { ConsultantJuridiqueInterfaceComponent } from './consultant-juridique-interface/consultant-juridique-interface.component';
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  {path: 'avocat-interface', component:AvocatInterfaceComponent},
  {path: 'consultant-jiridique-interface',component:ConsultantJuridiqueInterfaceComponent},
  {path: 'admin-dashboard',component:AdminDashboardComponent},


  { path: '**', redirectTo: '', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }