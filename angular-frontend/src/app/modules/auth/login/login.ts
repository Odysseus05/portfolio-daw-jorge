import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthStore } from '@shared/services/auth-store';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authStore = inject(AuthStore);
  private toastService = inject(ToastService);

  form!: FormGroup;
  loading: boolean = false;
  errorMessage: string = '';

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    try {
      await this.authStore.login(this.form.value);
      this.loading = false;
      this.toastService.success('¡Bienvenido!');
      this.router.navigate(['/tasks']);
    } catch (err: any) {
      this.loading = false;
      if (err.status === 401) {
        this.errorMessage = 'Email o contraseña incorrectos';
      } else {
        this.errorMessage = err.error?.message || 'Error al iniciar sesión';
      }
      this.toastService.error(this.errorMessage);
    }
  }
}
