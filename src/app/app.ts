import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { AppNavigation } from './shared/navigation';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppNavigation],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-yazeya');
}
