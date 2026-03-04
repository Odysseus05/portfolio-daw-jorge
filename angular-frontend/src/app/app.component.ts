import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
} as any)

export class AppComponent {
  public title = 'Onboarding Angular · Demo';
  public subtitle = 'Tu primera SPA conectada al backend Symfony';
  public description = 'Explora la estructura standalone, Tailwind y los primeros flujos de la aplicación.';
}
