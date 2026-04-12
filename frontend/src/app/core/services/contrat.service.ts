import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface PdfContrat {
  url: string;
  numeroAffaire: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContratService {
  private apiUrl = 'http://localhost:3030/contrat';
  
  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Token non trouvé');
      throw new Error('Token non trouvé');
    }

    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  createContrat(contratData: any): Observable<any> {
    const headers = this.getAuthHeaders();

    return this.http.post<any>(`${this.apiUrl}/ajouterContrat`, contratData, { headers })
      .pipe(
        catchError(error => {
          console.error('Erreur lors de la création du contrat:', error);
          return throwError(() => new Error('Échec de la création du contrat. Veuillez réessayer plus tard.'));
        })
      );
  }

  getPdfContrats(): Observable<any[]> {
  const headers = this.getAuthHeaders();
  return this.http.get<any[]>(`${this.apiUrl}/pdfs`, { headers })
    .pipe(
      catchError(error => {
        console.error('Erreur lors de la récupération des PDFs:', error);
        return throwError(() => new Error('Échec de la récupération des PDFs. Veuillez réessayer plus tard.'));
      })
    );
}

  accepterContrat(contratId: string): Observable<any> {
  const headers = this.getAuthHeaders();
  return this.http.put(`${this.apiUrl}/${contratId}/accepter`, {}, { headers });
}

refuserContrat(contratId: string): Observable<any> {
  const headers = this.getAuthHeaders();
  return this.http.put(`${this.apiUrl}/${contratId}/refuser`, {}, { headers });
}
getNotifications(): Observable<any[]> {
  const headers = this.getAuthHeaders();
  return this.http.get<any[]>(`${this.apiUrl}/notifications`, { headers })
    .pipe(
      catchError(error => {
        console.error('Erreur lors de la récupération des notifications:', error);
        return throwError(() => new Error('Échec de la récupération des notifications. Veuillez réessayer plus tard.'));
      })
    );
}

downloadContratPdf(fileName: string): Observable<Blob> {
  const headers = this.getAuthHeaders();
  
  // L'URL pointe vers la route de téléchargement du backend
  // On précise responseType: 'blob' pour que Angular traite le flux comme un fichier
  return this.http.get(`${this.apiUrl}/download/${fileName}`, {
    headers,
    responseType: 'blob' 
  }).pipe(
    catchError(error => {
      console.error('Erreur lors du téléchargement du PDF:', error);
      return throwError(() => new Error('Impossible de télécharger le PDF.'));
    })
  );
}

}
