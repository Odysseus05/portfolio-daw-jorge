import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup,
  FormsModule,
} from "@angular/forms";
import { Router } from "@angular/router";
import { AuthStore } from "../../../shared/services/auth-store";
import {
  AdminUsersApiService,
  AdminUser,
} from "../../../shared/services/admin-users.service";
import { ToastService } from "../../../shared/services/toast.service";
import { finalize } from "rxjs/operators";

@Component({
  selector: "app-admin-dashboard",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: "./dashboard-component.html",
})
export class AdminDashboardComponent implements OnInit {
  users: AdminUser[] = [];
  form!: FormGroup;
  q = "";
  creating = false;
  resettingId: number | null = null;

  constructor(
    public readonly store: AuthStore,
    private readonly api: AdminUsersApiService,
    private readonly fb: FormBuilder,
    private readonly toast: ToastService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(6)]],
      nombre: [""],
      roles: [["ROLE_USER"] as string[]],
    }) as FormGroup;
    this.load();
  }
  load(): void {
    this.api.getUsers(this.q).subscribe({ next: (u) => (this.users = u) });
  }

  create(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    if (this.creating) {
      return;
    }
    this.creating = true;
    this.api
      .createUser(this.form.getRawValue() as any)
      .pipe(finalize(() => (this.creating = false)))
      .subscribe({
        next: () => {
          this.toast.success("Usuario creado");
          this.form.reset({ roles: ["ROLE_USER"] });
          this.load();
        },
        error: () => this.toast.error("No se pudo crear el usuario"),
      });
  }

  resetPassword(id: number): void {
    if (this.resettingId === id) {
      return;
    }
    this.resettingId = id;
    this.api
      .resetPassword(id)
      .pipe(finalize(() => (this.resettingId = null)))
      .subscribe({
        next: (res) =>
          this.toast.info(
            `Password temporal: ${res.passwordTemporal}`,
            6000,
            [
              {
                label: "Copiar",
                action: () => this.copyToClipboard(res.passwordTemporal),
              },
            ]
          ),
        error: () => this.toast.error("No se pudo resetear la password"),
      });
  }

  logout(): void {
    this.store.clearSession();
    this.router.navigateByUrl("/");
  }

  private copyToClipboard(value: string): void {
    if (!value) {
      this.toast.warning("No hay password para copiar");
      return;
    }
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(value)
        .then(() => this.toast.success("Password copiada"))
        .catch(() => this.toast.error("No se pudo copiar la password"));
      return;
    }
    this.toast.warning("Tu navegador no permite copiar automáticamente");
  }
}
