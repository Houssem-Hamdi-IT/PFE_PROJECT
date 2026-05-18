import { Component, OnInit } from '@angular/core';
import { UserService } from '../core/services/user.service';
import { RoleService } from '../core/services/role.service';
import { User } from '../models/utilisateur.model';
import { Role } from '../models/role.model';

@Component({
  selector: 'app-liste-utilisateurs',
  templateUrl: './liste-utilisateurs.component.html',
  styleUrls: ['./liste-utilisateurs.component.css'],
})
export class ListeUtilisateursComponent implements OnInit {

  utilisateurs: User[] = [];
  filteredUtilisateurs: User[] = [];

  searchQuery: string = '';

  roles: Role[] = [];
  selectedRole: string = '';

  errorMessage: string | null = null;
  isLoading: boolean = true;

  isEmailModalOpen: boolean = false;
  selectedUserId: string | null = null;

  isRoleModalOpen: boolean = false;

  isEditModalOpen: boolean = false;
  selectedUserToEdit: User | null = null;

  // ================= PAGINATION =================
  pageSize: number = 5;
  currentPage: number = 1;
  totalPages: number = 1;
  pages: number[] = []; // 🔥 FIX MANQUANT

  constructor(
    private userService: UserService,
    private roleService: RoleService
  ) {}

  ngOnInit(): void {
    this.fetchUtilisateurs();
    this.fetchRoles();
  }

  // ================= USERS =================
  fetchUtilisateurs(): void {
    this.isLoading = true;

    this.userService.getUsersWithDetails().subscribe(
      (data) => {
        this.utilisateurs = data;
        this.applyFilterAndPagination();
        this.isLoading = false;
      },
      (error) => {
        this.errorMessage = 'Erreur lors de la récupération des utilisateurs.';
        this.isLoading = false;
      }
    );
  }

  fetchRoles(): void {
    this.roleService.getAllRoles().subscribe(
      (data) => this.roles = data,
      (error) => console.error(error)
    );
  }

  // ================= SEARCH =================
  filterUsers(): void {
    this.currentPage = 1;
    this.applyFilterAndPagination();
  }

  // ================= FILTER + PAGINATION =================
  applyFilterAndPagination(): void {
    const query = this.searchQuery.trim().toLowerCase();

    const filtered = this.utilisateurs.filter(u =>
      u.nom.toLowerCase().includes(query) ||
      u.prenom.toLowerCase().includes(query)
    );

    // pagination calcul
    this.totalPages = Math.ceil(filtered.length / this.pageSize);

    // pages array (🔥 FIX HTML ERROR)
    this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);

    // slice page
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;

    this.filteredUtilisateurs = filtered.slice(start, end);
  }

  // ================= PAGINATION ACTIONS =================
  goToPage(page: number): void {
    this.currentPage = page;
    this.applyFilterAndPagination();
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.applyFilterAndPagination();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.applyFilterAndPagination();
    }
  }

  // ================= EDIT =================
  openEditModal(user: User): void {
    this.selectedUserToEdit = { ...user };
    this.isEditModalOpen = true;
  }

  closeEditModal(): void {
    this.isEditModalOpen = false;
    this.selectedUserToEdit = null;
  }

  submitEdit(): void {
    if (!this.selectedUserToEdit?._id) return;

    this.userService.updateUser(this.selectedUserToEdit._id, this.selectedUserToEdit)
      .subscribe(
        (updatedUser) => {
          const index = this.utilisateurs.findIndex(u => u._id === updatedUser._id);
          if (index !== -1) this.utilisateurs[index] = updatedUser;

          this.applyFilterAndPagination();
          this.closeEditModal();

          alert('Utilisateur mis à jour');
        },
        (error) => console.error(error)
      );
  }

  // ================= DELETE =================
  supprimerUtilisateur(userId: string): void {
    if (!confirm('Supprimer cet utilisateur ?')) return;

    this.userService.deleteUser(userId).subscribe(
      () => {
        this.utilisateurs = this.utilisateurs.filter(u => u._id !== userId);
        this.applyFilterAndPagination();
      },
      (error) => console.error(error)
    );
  }

  // ================= ACTIVATE =================
  toggleActivation(userId: string): void {
    this.userService.toggleUserActivation(userId).subscribe(
      () => {
        const user = this.utilisateurs.find(u => u._id === userId);
        if (user) user.isActive = !user.isActive;
      },
      (error) => console.error(error)
    );
  }

  // ================= EMAIL =================
  openEmailModal(userId: string): void {
    this.selectedUserId = userId;
    this.isEmailModalOpen = true;
  }

  closeEmailModal(): void {
    this.isEmailModalOpen = false;
    this.selectedUserId = null;
  }

  // ================= ROLE =================
  openRoleModal(userId: string): void {
    this.selectedUserId = userId;
    this.isRoleModalOpen = true;
  }

  closeRoleModal(): void {
    this.isRoleModalOpen = false;
    this.selectedRole = '';
  }

  assignRoleToUser(userId: string, roleId: string): void {
    if (!userId || !roleId) return;

    this.roleService.assignRoleToUser(userId, roleId).subscribe(
      () => {
        alert('Rôle assigné');
        this.fetchUtilisateurs();
        this.closeRoleModal();
      },
      (error) => console.error(error)
    );
  }
}