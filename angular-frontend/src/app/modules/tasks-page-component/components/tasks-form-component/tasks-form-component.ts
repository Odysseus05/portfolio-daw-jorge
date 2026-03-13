import { Component, OnInit, inject, EventEmitter, Output, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
  selector: "app-tasks-form-component",
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: "./tasks-form-component.html",
})
export class TaskFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  @Output() submitted = new EventEmitter<any>();
  @Input() submitting = false;
  form!: FormGroup;

  ngOnInit(): void {
    this.form = this.fb.group({
      titulo: ["", [Validators.required, Validators.minLength(3)]],
      descripcion: ["", [Validators.maxLength(500)]],
      estado: ["pendiente", [Validators.required]],
      fechaLimite: [null],
    });
  }

  onSubmit(): void {
    if (this.submitting) {
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.emit(this.form.getRawValue());
    this.form.reset({ estado: 'pendiente' });
  }
}
