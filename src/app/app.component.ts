import { Component } from '@angular/core';

import { LiquidGlassCloseButtonComponent } from './components/liquid-glass-close-button/liquid-glass-close-button.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LiquidGlassCloseButtonComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  onSkipClick(): void {
    console.log('Skip button clicked');
  }
}
