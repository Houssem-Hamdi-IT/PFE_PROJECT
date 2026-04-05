import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { AvocatService } from '../core/services/avocat.service';

@Component({
  selector: 'app-register-avocat',
  templateUrl: './register-avocat.component.html',
  styleUrls: ['./register-avocat.component.css']
})
export class RegisterAvocatComponent {
avocat = {
    nom: '',
    prenom: '',
    email: '',
    password: '',
    phone: '',
    imageprofile: null,
    adresse: '',
    honoraires: 0,
    region: '',
    degreJuridiction: ''  // Ajout du champ "degreJuridiction"
  };

  message: string = '';

  constructor(private avocatService:AvocatService) {}

  onFileSelected(event: any) {
    this.avocat.imageprofile = event.target.files[0];
  }

 onSubmit() {
  if (!this.avocat.imageprofile) {
    this.message = 'Veuillez sélectionner une image de profil.';
    return;
  }

  console.log('Formulaire envoyé:', this.avocat);

  this.avocatService.registerAvocat(this.avocat, this.avocat.imageprofile).subscribe({
    next: (response) => {
      console.log("✅ Réponse du serveur:", response);
      this.message = response.message; // <-- utilise le message réel du backend
    },
    error: (error) => {
      console.error("🔥 Erreur API:", error);
      // Si le backend renvoie un message spécifique, utilise-le
      if (error.error && error.error.message) {
        this.message = error.error.message;
      } else {
        this.message = 'Erreur lors de l\'enregistrement de l\'avocat.';
      }
    }
  });
}
}
