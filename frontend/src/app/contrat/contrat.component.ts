import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContratService } from '../core/services/contrat.service';
import {  ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-contrat',
  templateUrl: './contrat.component.html',
  styleUrls: ['./contrat.component.css'],
          encapsulation: ViewEncapsulation.None  // ← ajoute cette ligne

})
export class ContratComponent implements OnInit {

  contratForm!: FormGroup;

  pdfUrl: string | null = null;
  pdfGenerated = false;

  constructor(
    private fb: FormBuilder,
    private contratService: ContratService
  ) {}

  ngOnInit(): void {
    this.contratForm = this.fb.group({
      avocatNom: ['', Validators.required],
      avocatPrenom: ['', Validators.required],

      consultantJuridiqueNom: ['', Validators.required],
      consultantJuridiquePrenom: ['', Validators.required],

      numeroAffaire: ['', Validators.required],

      objet: ['', Validators.required],
      montant: ['', Validators.required],
      direction: [''],

      dateSignature: ['', Validators.required],
      dateEffet: ['', Validators.required],
      dateFin: [''],
      duree: [''],
      datePreavis: [''],

      etat: ['en attente']
    });
  }

  onSubmit(): void {
    if (this.contratForm.invalid) {
      this.contratForm.markAllAsTouched();
      return;
    }

    this.pdfGenerated = false;
    this.pdfUrl = null;

    this.contratService.createContrat(this.contratForm.value)
      .subscribe({
        next: (res: any) => {

          console.log('📦 Réponse backend:', res);

          // ✅ CAS 1 : backend retourne contrat dans res.contrat
          if (res?.contrat?.fichier) {
            this.pdfUrl = res.contrat.fichier;
          }

          // ✅ CAS 2 : backend retourne directement fichier
          else if (res?.fichier) {
            this.pdfUrl = res.fichier;
          }

          // ❗ fallback
          else {
            console.warn('⚠️ PDF non trouvé dans la réponse');
          }

          // ✅ afficher succès seulement si PDF existe
          if (this.pdfUrl) {
            this.pdfGenerated = true;
          }
        },

        error: (err) => {
          console.error('❌ Erreur création contrat:', err);
        }
      });
  }

  getPdfUrl(): string {
    return this.pdfUrl
      ? `http://localhost:3030/pdfs/${this.pdfUrl}`
      : '';
  }
}