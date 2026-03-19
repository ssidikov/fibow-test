# Angular Architecture Note — Skip Button Component

## 1. Component Structure

```typescript
@Component({
  selector: 'app-skip-button',
  standalone: true,
  templateUrl: './skip-button.component.html',
  styleUrl: './skip-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.ShadowDom
})
export class SkipButtonComponent {
  /** Accessible label (defaults to "Fermer") */
  @Input() ariaLabel = 'Fermer';

  /** Optional icon override — defaults to close/X */
  @Input() icon: 'close' | 'skip' | 'dismiss' = 'close';

  /** Visual variant (future-proof) */
  @Input() variant: 'glass' | 'solid' = 'glass';

  /** Emitted on click / keyboard activation */
  @Output() skipAction = new EventEmitter<void>();

  onActivate(): void {
    this.skipAction.emit();
  }
}
```

**Template sketch:**

```html
<button
  class="skip-button"
  type="button"
  [attr.aria-label]="ariaLabel"
  (click)="onActivate()"
  (keydown.enter)="onActivate()"
  (keydown.space)="onActivate()"
>
  <svg class="skip-button__icon" ... aria-hidden="true">…</svg>
  <span class="skip-button__glass-overlay" aria-hidden="true"></span>
</button>
```

---

## 2. Design System Placement

| Level       | Category    | Token set          |
| ----------- | ----------- | ------------------ |
| **Atom**    | `buttons/`  | `skip-button`      |

This is an **atom** — a single-purpose, self-contained UI primitive. It has no dependency on other components and can be composed into molecules (e.g., a video overlay toolbar) or organisms (e.g., a modal header).

Recommended file tree:

```
libs/design-system/src/lib/atoms/skip-button/
├── skip-button.component.ts
├── skip-button.component.html
├── skip-button.component.scss
├── skip-button.component.spec.ts
└── index.ts
```

---

## 3. SCSS Encapsulation Strategy

| Option                       | Chosen | Rationale                                          |
| ---------------------------- | ------ | -------------------------------------------------- |
| `ViewEncapsulation.Emulated` | ❌      | Attribute-selector pollution, leaky to global CSS  |
| `ViewEncapsulation.ShadowDom`| ✅      | True style isolation — glass shadows can't leak    |
| `ViewEncapsulation.None`     | ❌      | Global scope — dangerous in a design system        |

With **ShadowDom**, the CSS custom properties (design tokens defined in `_variables.scss`) still cascade **into** the Shadow DOM, which means the component inherits the global token palette while keeping its own styles fully isolated.

---

## 4. Reusability Across the Fibow App

1. **Expose via shared library** — `@fibow/design-system` barrel export.
2. **Variant system** — use the `variant` input to switch between `glass` and `solid` backgrounds via CSS class modifiers (`.skip-button--solid`).
3. **Icon slot** — accept a `TemplateRef` via `@ContentChild` for full icon flexibility, or keep the built-in SVG set.
4. **Theming** — all values are CSS custom properties. Override `--color-glass-bg` at any parent scope to re-theme without touching the component.

```html
<!-- Usage examples -->
<app-skip-button (skipAction)="closeOverlay()" />
<app-skip-button ariaLabel="Passer la vidéo" icon="skip" />
<app-skip-button variant="solid" (skipAction)="dismiss()" />
```

---

## 5. Accessibility

| Concern               | Implementation                                        |
| ---------------------- | ----------------------------------------------------- |
| **Role**               | Native `<button>` — no extra ARIA role needed         |
| **Label**              | `aria-label` bound to `@Input() ariaLabel`            |
| **Keyboard**           | Enter + Space handled natively by `<button>`          |
| **Focus indicator**    | `:focus-visible` outline (2px blue, 3px offset)       |
| **Decorative content** | SVG + overlay have `aria-hidden="true"`               |
| **Reduced motion**     | Add `@media (prefers-reduced-motion: reduce)` to skip entrance animation |

**Reduced-motion media query (add to `component.scss`):**

```scss
@media (prefers-reduced-motion: reduce) {
  .skip-button {
    animation: none;
    transition: none;
  }
}
```
