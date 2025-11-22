import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { NgForm, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  selectedRole: string = 'CLIENT';
  errorMessage = '';
  successMessage = '';
  isLoading = false;

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit(form: NgForm) {
    if (form.invalid) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    // ✅ Préparation des données pour le backend Spring Boot
    const formData = this.prepareFormData(form.value);

    console.log('Données envoyées au backend:', formData);

    this.auth.register(formData).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.successMessage = 'Compte créé avec succès! Redirection...';
        this.errorMessage = '';
        
        // Redirection après 2 secondes
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Erreur complète:', err);
        
        if (err.error && err.error.message) {
          this.errorMessage = err.error.message;
        } else if (err.status === 400) {
          this.errorMessage = 'Données invalides. Vérifiez les informations.';
        } else if (err.status === 409) {
          this.errorMessage = 'Cet email est déjà utilisé.';
        } else {
          this.errorMessage = 'Erreur lors de la création du compte. Veuillez réessayer.';
        }
      }
    });
  }

  // ✅ Méthode pour préparer les données selon le format backend
  private prepareFormData(formValue: any): any {
    const baseData = {
      email: formValue.email,
      password: formValue.password,
      role: this.selectedRole
    };

    if (this.selectedRole === 'CLIENT') {
      return {
        ...baseData,
        nom: formValue.nom,
        prenom: formValue.prenom,
        telephone: formValue.telephone || '',
        adresse: formValue.adresse || '',
        ville: formValue.ville || ''
      };
    } else {
      return {
        ...baseData,
        nom: formValue.nom,
        prenom: formValue.prenom,
        telephone: formValue.telephone || '',
        localisation: formValue.localisation || ''
      };
    }
  }

  onRoleChange(role: string) {
    this.selectedRole = role;
    this.errorMessage = '';
  }
}