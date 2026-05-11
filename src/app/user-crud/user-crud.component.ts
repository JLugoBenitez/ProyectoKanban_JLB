import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../data.service';
import { User } from '../models';

@Component({
  selector: 'app-user-crud',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-crud.component.html',
  styleUrls: ['./user-crud.component.css']
})
export class UserCrudComponent {
  dataService = inject(DataService);

  userForm: User = { id: '', name: '', surnames: '', email: '' };
  isEditing = false;
  errorMsg = '';

  onSubmit(event: Event) {
    // Requirements specifically ask to use "Prevent Default" to handle validation/submission
    event.preventDefault();
    this.errorMsg = '';

    if (!this.userForm.id || !this.userForm.name || !this.userForm.email) {
      this.errorMsg = 'Por favor, rellene los campos obligatorios (ID, Nombre, Email).';
      return;
    }

    const users = this.dataService.users();
    
    // Check duplicates
    if (!this.isEditing) {
      if (users.some(u => u.id === this.userForm.id)) {
        this.errorMsg = 'El ID de usuario ya existe.';
        return;
      }
      if (users.some(u => u.email === this.userForm.email)) {
        this.errorMsg = 'El Email de usuario ya existe.';
        return;
      }
      this.dataService.addUser({ ...this.userForm });
    } else {
      // If editing, check if email exists on another user
      if (users.some(u => u.email === this.userForm.email && u.id !== this.userForm.id)) {
        this.errorMsg = 'El Email ya está en uso por otro usuario.';
        return;
      }
      this.dataService.updateUser({ ...this.userForm });
      this.isEditing = false;
    }

    this.resetForm();
  }

  editUser(user: User) {
    this.userForm = { ...user };
    this.isEditing = true;
    this.errorMsg = '';
  }

  deleteUser(id: string) {
    if (confirm('¿Estás seguro de eliminar este usuario?')) {
      this.dataService.deleteUser(id);
      if (this.isEditing && this.userForm.id === id) {
        this.resetForm();
        this.isEditing = false;
      }
    }
  }

  resetForm() {
    this.userForm = { id: '', name: '', surnames: '', email: '' };
    this.isEditing = false;
    this.errorMsg = '';
  }
}
