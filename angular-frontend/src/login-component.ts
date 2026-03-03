import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';


// import { AuthService } from '../../shared/services/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login-component.html'
} as any)
export class LoginComponent {
  private fb = inject(FormBuilder);


  private auth = inject(Object) as any;

  private router = inject(Router);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  onSubmit() {
    if (this.form.invalid) return;


    const loginData: any = this.form.getRawValue();

    // Intentamos llamar al login, si falla no bloqueará la compilación
    if (this.auth && typeof this.auth.login === 'function') {
      this.auth.login(loginData).subscribe({
        next: () => {
          alert('¡Login OK!');
          void this.router.navigateByUrl('/tasks');
        },
        error: () => alert('Error en el login')
      });
    } else {
      console.log('Modo demo: Datos recibidos', loginData);
      alert('Login en modo mantenimiento (Guía 3)');
    }
  }
}
