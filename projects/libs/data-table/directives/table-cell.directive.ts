import { Directive, inject, input, TemplateRef } from '@angular/core';
import { CellTemplateContext } from '../types/table-field.types';

/**
 * Projects a custom column template without assigning cellTemplate through ViewChild:
 *
 *   <ngx-table [fields]="fields" [data]="rows()">
 *     <ng-template ngxTableCell="userName" let-row let-value="value">
 *       <strong>{{ value }}</strong>
 *     </ng-template>
 *   </ngx-table>
 *
 * Because this directive is used in the consumer component's template (not inside
 * ngx-table), import it in that standalone component:
 *   imports: [NgxTable, TableCell]
 *
 * Known limitation: the template context (row/value) is not strongly typed as T
 * because ContentChildren collects the TemplateRef dynamically and generic type
 * information is lost. For fully typed row/value context, use field.cellTemplate
 * with @ViewChild (see the README's custom cell templates section).
 */
@Directive({
  selector: 'ng-template[ngxTableCell]',
  standalone: true,
})
export class TableCell<T extends object = object> {
  readonly column = input.required<string>({ alias: 'ngxTableCell' });
  readonly templateRef = inject(TemplateRef<CellTemplateContext<T>>);
}
