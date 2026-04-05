import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ConsultantService {

 private apiUrl = 'http://localhost:3030/consultantJuridique/register_PersonelJuredique'; // URL de ton backend

  constructor(private http: HttpClient) {}

  registerDemandeur(consultantJuridqueData: any, file: File): Observable<any> {

    const formData: FormData = new FormData();
    
    formData.append('nom', consultantJuridqueData.nom);
    formData.append('prenom', consultantJuridqueData.prenom);
    formData.append('email', consultantJuridqueData.email);
    formData.append('password', consultantJuridqueData.password);
    formData.append('phone', consultantJuridqueData.phone);
    formData.append('cin', consultantJuridqueData.cin);
    formData.append('matricule', consultantJuridqueData.matricule);
    formData.append('ficheCarriere', consultantJuridqueData.ficheCarriere);
    formData.append('contratTravail', consultantJuridqueData.contratTravail);
    formData.append('decisionsPromotions', consultantJuridqueData.decisionsPromotions);

     if (file) {
          formData.append('imageprofile', file, file.name);
        }
    
        // Pas besoin de token pour cette méthode, donc on ne l'ajoute pas aux headers
        return this.http.post(this.apiUrl, formData).pipe(
          catchError((error) => {
            console.error('Erreur lors de l\'enregistrement de personnel juridique:', error);
            return throwError(() => new Error('Erreur lors de l\'enregistrement de personel juridique.'));
          })
        );
      }
}
