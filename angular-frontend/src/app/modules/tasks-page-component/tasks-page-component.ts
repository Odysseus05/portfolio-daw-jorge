import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { PageTitle } from '../../shared/components/page-title/page-title';
import { BackToLandingButtonComponent } from '../../shared/components/back-to-landing-button/back-to-landing-button';

interface Task {
  title: string;
  status: 'pendiente' | 'en progreso' | 'completada';
  dueDate: string | null;
}

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [CommonModule, PageTitle, BackToLandingButtonComponent],
  templateUrl: './tasks-page-component.html',
  host: {
    '[@listAnimation]': ''
  },
  animations: [
    trigger('listAnimation', [
      transition('* <=> *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger('100ms', [
            animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class TasksPageComponent {
  userName: string = 'Jorge';

  tasks: Task[] = [
    { title: 'Aprender Angular', status: 'en progreso', dueDate: '2025-11-15' },
    { title: 'Practicar con TypeScript', status: 'pendiente', dueDate: '2025-11-20' },
    { title: 'Estudiar Tailwind', status: 'completada', dueDate: null }
  ];
}
