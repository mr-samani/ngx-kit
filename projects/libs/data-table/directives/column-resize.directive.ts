import { Directive, ElementRef, HostListener, inject, input, output } from '@angular/core';

/**
 * Drag handle for column resizing. It is positioned at the logical inline-end
 * edge, so it automatically follows [dir="rtl"]. The delta calculation is
 * reversed in RTL to keep dragging intuitive.
 *
 * The table stores the resulting width in a width map rather than applying it
 * directly to the column style. The column is also marked as manually resized,
 * so subsequent renders or data changes do not reset its width.
 */
@Directive({
  selector: '[ngxColumnResize]',
  standalone: true,
  host: {
    class: 'ngx-table__resize-handle',
    role: 'separator',
    'aria-orientation': 'vertical',
  },
})
export class ColumnResize {
  readonly startWidth = input.required<number>({ alias: 'ngxColumnResizeWidth' });
  readonly minWidth = input<number>(40, { alias: 'ngxColumnResizeMin' });
  readonly maxWidth = input<number>(1000, { alias: 'ngxColumnResizeMax' });
  readonly direction = input<'ltr' | 'rtl'>('ltr', { alias: 'ngxColumnResizeDir' });

  readonly resizing = output<number>();
  readonly resizeEnd = output<number>();

  private readonly elementRef = inject(ElementRef<HTMLElement>);

  private dragging = false;
  private startX = 0;
  private baseWidth = 0;

  @HostListener('pointerdown', ['$event'])
  onPointerDown(event: PointerEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragging = true;
    this.startX = event.clientX;
    // Read the column's actual rendered width rather than relying only on the
    // input value. Columns without an explicit width (flex: 1 1 0) fill the
    // remaining space and have no known numeric width in advance, so the DOM
    // is the reliable source for the starting width of the drag operation.
    const measured = this.elementRef.nativeElement.parentElement?.getBoundingClientRect().width;
    this.baseWidth = measured && measured > 0 ? measured : this.startWidth();
    (event.target as HTMLElement).setPointerCapture(event.pointerId);
  }

  @HostListener('pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    if (!this.dragging) return;
    this.resizing.emit(this.computeWidth(event.clientX));
  }

  @HostListener('pointerup', ['$event'])
  @HostListener('pointercancel', ['$event'])
  onPointerUp(event: PointerEvent): void {
    if (!this.dragging) return;
    this.dragging = false;
    this.resizeEnd.emit(this.computeWidth(event.clientX));
  }

  private computeWidth(clientX: number): number {
    const delta = clientX - this.startX;
    const signedDelta = this.direction() === 'rtl' ? -delta : delta;
    const raw = this.baseWidth + signedDelta;
    return Math.min(this.maxWidth(), Math.max(this.minWidth(), raw));
  }
}
