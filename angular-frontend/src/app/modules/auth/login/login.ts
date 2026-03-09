import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

import { AuthService } from '@shared/services/auth-service';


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
  private authService = inject(AuthService);

  form!: FormGroup;
  loading: boolean = false;
  errorMessage: string | null = null;

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.errorMessage = null;

      this.authService.login(this.form.value).subscribe({
        next: (res: any) => {
          this.loading = false;
          console.log('Login OK');
          this.router.navigate(['/tasks']);
        },
        error: (err: any) => {
          this.loading = false;
          this.errorMessage = 'Email o contraseña incorrectos';
          console.error('Error capturado:', err);
        }
      });
    } else {
      this.form.markAllAsTouched();
    }
  }
}
