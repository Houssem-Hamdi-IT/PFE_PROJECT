import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  showLogin: boolean = false;
  email: string = '';
  password: string = '';

  openLogin() {
    this.showLogin = true;
  }

  closeLogin() {
    this.showLogin = false;
  }

  submitLogin() {
    console.log('Email:', this.email, 'Password:', this.password);
    // Ici tu peux appeler ton API pour authentifier
    this.closeLogin();
  }
}