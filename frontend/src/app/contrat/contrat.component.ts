import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContratService } from '../core/services/contrat.service'; // Importer le service

@Component({
  selector: 'app-contrat',
  templateUrl: './contrat.component.html',
  styleUrls: ['./contrat.component.css']
})
export class ContratComponent implements OnInit {

  contratForm: FormGroup;

  pdfUrl: string | undefined;
  pdfGenerated: boolean = false;

  constructor(private fb: FormBuilder, private contratService: ContratService) { 
    // Initialisation du formulaire avec les champs du template
    this.contratForm = this.fb.group({
      avocatNom: ['', Validators.required],
      avocatPrenom: ['', Validators.required],
      consultantJuridiqueNom: ['', Validators.required],    // Remplacé ici
      consultantJuridiquePrenom: ['', Validators.required], // Remplacé ici
      numeroAffaire: ['', Validators.required],
      objet: ['', Validators.required],
      montant: ['', Validators.required],
      direction: [''],
      dateSignature: ['', Validators.required],
      dateEffet: ['', Validators.required],
      duree: [''],
      dateFin: [''],
      datePreavis: [''],
      etat: ['en attente']
    });
  }

  ngOnInit(): void {
  }

  onSubmit(): void {
    console.log('Données envoyées au backend :', this.contratForm.value);
    if (this.contratForm.valid) {
      this.contratService.createContrat(this.contratForm.value).subscribe(
        (response) => {
          console.log('Contrat créé avec succès', response);

          if (response && response.fichier) {
            this.pdfUrl = response.fichier;
            this.pdfGenerated = true;
          } else {
            console.error('Le fichier n\'a pas été retourné dans la réponse.');
          }
        },
        (error) => {
          console.error('Erreur lors de la création du contrat', error);
        }
      );
    }
  }

  getPdfUrl(): string {
    // Vérification pour éviter l'erreur si pdfUrl est undefined
    if (this.pdfUrl) {
      return `http://localhost:3030/pdfs/${this.pdfUrl}`;
    } else {
      return ''; // Retourne une chaîne vide si pdfUrl n'est pas défini
    }
  }

  telecharger(fileName: string) {
  if (!fileName) {
    alert("Aucun fichier associé à ce contrat.");
    return;
  }

  this.contratService.downloadContratPdf(fileName).subscribe({
    next: (blob: Blob) => {
      // Création d'un lien temporaire dans le navigateur
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName; // Le nom sous lequel le fichier sera enregistré
      document.body.appendChild(a);
      a.click();
      
      // Nettoyage après le téléchargement
      window.URL.revokeObjectURL(url);
      a.remove();
    },
    error: (err) => {
      console.error(err);
      alert("Erreur lors du téléchargement du fichier.");
    }
  });
}
}