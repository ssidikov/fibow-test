import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';

@Component({
  selector: 'fibow-liquid-glass-close-button',
  standalone: true,
  templateUrl: './liquid-glass-close-button.component.html',
  styleUrls: ['./liquid-glass-close-button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LiquidGlassCloseButtonComponent {
  @Input() ariaLabel = 'Fermer';
  @Input() title = 'Fermer';
  @Input() disabled = false;
  @Output() readonly closeClick = new EventEmitter<void>();

  protected onButtonClick(): void {
    if (this.disabled) {
      return;
    }

    this.closeClick.emit();
  }
}
