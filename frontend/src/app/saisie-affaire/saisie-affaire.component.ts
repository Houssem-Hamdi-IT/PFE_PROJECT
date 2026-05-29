import { Component } from '@angular/core';
import { AffaireService } from '../core/services/affaire.service';
import { Router } from '@angular/router';
import {  ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-saisie-affaire',
  templateUrl: './saisie-affaire.component.html',
  styleUrls: ['./saisie-affaire.component.css'],
          encapsulation: ViewEncapsulation.None  // ← ajoute cette ligne

})
export class SaisieAffaireComponent {

  numeroAffaire: string = '';
  affaireId: string = '';

  objetsSaisis: string = '';
  dateAudience: string = '';
  numeroSaisie: string = '';
  nomAdverse: string = '';
  numeroPV: string = '';
  montantSaisi: string = '';

  affaire: any = null;

  errorMessage: string | null = null;
  successMessage: string | null = null;

  loading: boolean = false;

  constructor(
    private affaireService: AffaireService,
    private router: Router
  ) {}

  // =========================
  // SEARCH AFFAIRE
  // =========================
  onSearch(): void {

    console.log("🔎 SEARCH CLICK");

    if (!this.numeroAffaire) {
      this.errorMessage = "Numéro d'affaire requis";
      return;
    }

    this.loading = true;

    this.affaireService.rechercherAffaireParNumero(this.numeroAffaire).subscribe(
      (data) => {

        console.log("✅ AFFAIRE TROUVÉE :", data);

        this.affaire = data;
        this.affaireId = data?._id || '';

        this.errorMessage = null;
        this.successMessage = null;
        this.loading = false;
      },
      (error) => {

        console.error("❌ SEARCH ERROR :", error);

        this.affaire = null;
        this.affaireId = '';

        this.errorMessage = "Erreur lors de la recherche de l'affaire";
        this.loading = false;
      }
    );
  }

  // =========================
  // ASSIGN SAISIE
  // =========================
  assignSaisie(): void {

    console.log("🔥 CLICK ASSIGN SAISIE");

    console.log("📦 DATA:", {
      affaireId: this.affaireId,
      objetsSaisis: this.objetsSaisis,
      dateAudience: this.dateAudience,
      numeroSaisie: this.numeroSaisie,
      nomAdverse: this.nomAdverse,
      numeroPV: this.numeroPV,
      montantSaisi: this.montantSaisi
    });

    // VALIDATION SIMPLE
    if (
      !this.affaireId ||
      !this.objetsSaisis ||
      !this.dateAudience ||
      !this.numeroSaisie ||
      !this.nomAdverse ||
      !this.numeroPV ||
      !this.montantSaisi
    ) {
      this.errorMessage = "Tous les champs sont obligatoires";
      this.successMessage = null;
      return;
    }

    const payload = {
      affaireId: this.affaireId,
      objetsSaisis: this.objetsSaisis,
      dateAudience: this.dateAudience,
      numeroSaisie: this.numeroSaisie,
      nomAdverse: this.nomAdverse,
      numeroPV: this.numeroPV,
      montantSaisi: this.montantSaisi
    };

    this.affaireService.assignSaisieToAffaire(payload).subscribe(
      (res) => {

        console.log("✅ SUCCESS :", res);

        this.successMessage = "Saisie ajoutée avec succès";
        this.errorMessage = null;

        // RESET FORM
        this.objetsSaisis = '';
        this.dateAudience = '';
        this.numeroSaisie = '';
        this.nomAdverse = '';
        this.numeroPV = '';
        this.montantSaisi = '';

      },
      (err) => {

        console.error("❌ ERROR :", err);

        this.errorMessage =
          err?.error?.message ||
          "Erreur lors de l'ajout de la saisie";

        this.successMessage = null;
      }
    );
  }
}