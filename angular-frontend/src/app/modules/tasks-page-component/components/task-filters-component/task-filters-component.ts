import { Component, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { TaskFilters } from '@shared/interfaces/tasks';

@Component({
  selector: 'app-task-filters',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-filters-component.html',
  styleUrls: ['./task-filters-component.css']
})
export class TaskFiltersComponent implements OnInit {
  private fb = inject(FormBuilder);


  @Output() filtersChanged = new EventEmitter<TaskFilters>();

  filterForm: FormGroup = this.fb.group({
    texto: [''],
    estado: [''],
    mostrarSoloPendientes: [false],
    fechaDesde: [null],
    fechaHasta: [null]
  });

  ngOnInit(): void {
    this.filterForm.valueChanges.pipe(
      debounceTime(400),
      distinctUntilChanged()
    ).subscribe(v => {

      const filters: TaskFilters = {
        q: v.texto?.trim() || undefined,
        estado: v.mostrarSoloPendientes ? 'pendiente' : (v.estado || undefined),
        fechaDesde: v.fechaDesde || undefined,
        fechaHasta: v.fechaHasta || undefined
      };

      this.filtersChanged.emit(filters);
    });
  }


  onReset(): void {
    this.filterForm.reset({ texto: '', estado: '', mostrarSoloPendientes: false });
  }

  onApply(): void {
    const v = this.filterForm.value;
    const filters: TaskFilters = {
      q: v.texto?.trim() || undefined,
      estado: v.mostrarSoloPendientes ? 'pendiente' : (v.estado || undefined),
      fechaDesde: v.fechaDesde || undefined,
      fechaHasta: v.fechaHasta || undefined
    };
    this.filtersChanged.emit(filters);
  }
}
