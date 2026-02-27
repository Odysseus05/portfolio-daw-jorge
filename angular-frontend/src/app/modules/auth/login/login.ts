import { Component, OnInit, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../shared/services/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule], // El ejercicio exige ReactiveFormsModule
  templateUrl: './login-component.html'
})
export class LoginComponent implements OnInit {
  // Usamos inject para seguir la guía del ejercicio
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  form!: FormGroup;
  loading = false;

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        console.log('Login OK');
        // COMENTA ESTA LÍNEA hasta que crees la ruta /tasks
        // this.router.navigateByUrl('/tasks');
      },
      error: () => this.loading = false
    });
  }
}

