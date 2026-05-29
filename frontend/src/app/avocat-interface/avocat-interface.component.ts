import { Component, OnInit } from '@angular/core';
import { AuthService } from '../core/services/auth.service';
import { Router } from '@angular/router';
import { ContratService } from '../core/services/contrat.service';
import {  ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-avocat-interface',
  templateUrl: './avocat-interface.component.html',
  styleUrls: ['./avocat-interface.component.css'],
    encapsulation: ViewEncapsulation.None  // ← ajoute cette ligne

})
export class AvocatInterfaceComponent implements OnInit {

  user: any = {};
  isAddAffaireModal = false;
  isLoading = false;
  isChatbotVisible = false;

  notifications: any[] = [];
  hasNewNotifications = false;
  showNotificationPanel = false;

  constructor(
    private authService: AuthService,
    private contratService: ContratService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.getUserInfo().subscribe({
      next: (data: any) => this.user = data,
      error: (err: any) => console.error('Erreur récupération user', err)
    });

    this.loadNotifications();
  }

  loadNotifications() {
    this.contratService.getNotifications().subscribe({
      next: (data: any[]) => {
        this.notifications = data;

        const viewedJson = localStorage.getItem('notificationsViewedIds');
        const viewedIds: string[] = viewedJson ? JSON.parse(viewedJson) : [];

        this.hasNewNotifications = this.notifications.some(
          notif => !viewedIds.includes(notif._id)
        );
      },
      error: (err: any) =>
        console.error('Erreur chargement notifications', err)
    });
  }

  toggleNotifications() {
    this.showNotificationPanel = !this.showNotificationPanel;

    if (this.showNotificationPanel) {
      const allIds = this.notifications.map(n => n._id);
      localStorage.setItem('notificationsViewedIds', JSON.stringify(allIds));
      this.hasNewNotifications = false;
    }
  }

  toggleChatbot() {
    this.isChatbotVisible = !this.isChatbotVisible;
  }

  // ✅ AJOUT MANQUANT
  openAddAffaireModal() {
    this.isAddAffaireModal = true;
  }

  // ✅ AJOUT MANQUANT
  closeAddAffaireModal() {
    this.isAddAffaireModal = false;
  }

  logout() {
    this.isLoading = true;

    this.authService.logout().subscribe({
      next: () => {
        this.authService.clearToken();

        setTimeout(() => {
          this.router.navigate(['/login']);
          this.isLoading = false;
        }, 2000);
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
}