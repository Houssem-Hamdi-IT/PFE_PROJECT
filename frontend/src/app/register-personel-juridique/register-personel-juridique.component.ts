import { Component } from '@angular/core';
import { ConsultantService } from '../core/services/consultant.service';

@Component({
  selector: 'app-register-personel-juridique',
  templateUrl: './register-personel-juridique.component.html',
  styleUrls: ['./register-personel-juridique.component.css']
})
export class RegisterPersonelJuridiqueComponent {
  consultantJuridique: any = {};
  message = '';

  constructor(private consultantService: ConsultantService) {}

  // Gestion de la sélection du fichier
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.consultantJuridique.imageprofile = file;
      console.log("✅ Fichier sélectionné:", file);
    }
  }

  // Envoi du formulaire
  onSubmit() {
    if (!this.consultantJuridique.imageprofile) {
      this.message = 'Veuillez sélectionner une image de profil.';
      return;
    }

    console.log('✅ Formulaire envoyé:', this.consultantJuridique);

    // Appel correct du service
    this.consultantService.registerDemandeur(
      this.consultantJuridique, 
      this.consultantJuridique.imageprofile
    ).subscribe({
      next: (response: any) => { // ajout du type 'any' pour TS7006
        this.message = 'Inscription consultant juridique réussie !';
        console.log("✅ Réponse du serveur:", response);
      },
      error: (error: any) => {   // ajout du type 'any' pour TS7006
        this.message = 'Email déjà existant !';
        console.error("🔥 Erreur API:", error);
      }
    });
  }
}