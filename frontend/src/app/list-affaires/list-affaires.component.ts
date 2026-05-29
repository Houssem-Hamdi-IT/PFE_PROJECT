import { Component, OnInit } from '@angular/core';
import { AffaireService } from '../core/services/affaire.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-list-affaires',
  templateUrl: './list-affaires.component.html',
  styleUrls: ['./list-affaires.component.css']
})
export class ListAffairesComponent implements OnInit {

  affaires: any[] = [];
  loading: boolean = false;
  errorMsg: string = '';

  // Variables pour la modale d'assignation
  showModal: boolean = false;
  avocatsEligibles: any[] = [];
  selectedAffaireId: string = '';
  modalLoading: boolean = false;
  modalError: string = '';

  constructor(private affaireService: AffaireService) {}

  ngOnInit(): void {
    this.loadAffaires();
  }

  // ===================== LOAD AFFAIRES =====================
  loadAffaires(): void {
    this.loading = true;
    this.errorMsg = '';

    this.affaireService.getAllAffaires()
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: data => this.affaires = data,
        error: () => this.errorMsg = 'Erreur lors de la récupération des affaires'
      });
  }

  // ===================== DELETE AFFAIRE =====================
  onDelete(affaireId: string): void {

    if (!confirm('Voulez-vous vraiment supprimer cette affaire ?')) {
      return;
    }

    this.affaireService.supprimerAffaire(affaireId)
      .subscribe({
        next: (res) => {
          console.log('Affaire supprimée avec succès:', res);
          this.loadAffaires(); // refresh list
        },
        error: (err) => {
          console.error('Erreur suppression:', err);
          this.errorMsg = err.message || 'Erreur lors de la suppression';
        }
      });
  }

  // ===================== EDIT =====================
  onEdit(affaireId: string): void {
    console.log('Modifier l\'affaire avec ID:', affaireId);
  }

  // ===================== ASSIGN MODAL =====================
  onAssign(affaireId: string): void {
    this.selectedAffaireId = affaireId;
    this.modalError = '';
    this.modalLoading = true;
    this.avocatsEligibles = [];

    this.affaireService.getAvocatsEligibles(affaireId)
      .pipe(finalize(() => this.modalLoading = false))
      .subscribe({
        next: (list) => {
          this.avocatsEligibles = list;
          this.showModal = true;
        },
        error: (err) => {
          console.error('Erreur lors de la récupération des avocats éligibles :', err);
          this.modalError = 'Impossible de charger les avocats';
        }
      });
  }

  // ===================== ASSIGN AVOCAT =====================
  assignerAvocat(utilisateurId: string): void {
    this.modalError = '';
    this.modalLoading = true;

    this.affaireService.assignAvocatToAffaire(utilisateurId, this.selectedAffaireId)
      .pipe(finalize(() => this.modalLoading = false))
      .subscribe({
        next: () => {
          alert('Avocat assigné avec succès 🎉');
          this.fermerModal();
          this.loadAffaires();
        },
        error: err => {
          console.error('Erreur lors de l\'assignation:', err);
          this.modalError = err.message || 'Erreur serveur';
        }
      });
  }

  // ===================== FORMAT DATE =====================
  formatDate(date: string): string {
    const parsedDate = new Date(date);
    return !isNaN(parsedDate.getTime()) ? parsedDate.toLocaleDateString() : '—';
  }

  // ===================== CLOSE MODAL =====================
  fermerModal(): void {
    this.showModal = false;
  }
}