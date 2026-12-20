# ngx-kit/data-table

A standalone, signal-based Angular data table with strongly typed columns and cell renderers. It includes client-side sorting, filtering and pagination, lazy (server-side) mode, multi-column sorting, column resizing, custom cell templates/renderers, RTL support and configurable localization.

## Installation

```bash
npm install ngx-kit
```

## Quick start

Register the table and pagination providers in your application configuration:

```ts
// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideTable, providePagination } from 'ngx-kit/data-table';

export const appConfig: ApplicationConfig = {
  providers: [provideTable(), providePagination()],
};
```

Both providers have defaults, but registering them explicitly is recommended when you want to configure the table globally.

## Localization (i18n)

The built-in table, filter, and pagination labels are **English by default**. You do not need to provide localization configuration unless you want to change one or more labels.

Table and filter labels are configured through `provideTable({ localization })`. Pagination labels are configured separately through `providePagination({ localization })`.

### Changing labels

Override only the labels that should differ from the defaults. Any omitted key keeps its default English text.

For example, to customize the empty state:

```ts
provideTable({
  localization: {
    noData: 'Nothing to show',
  },
});
```

To customize a pagination label:

```ts
providePagination({
  localization: {
    next: 'More',
  },
});
```

Both localization objects are partial and fully typed. TypeScript reports unknown or misspelled keys.

### Table and filter localization keys

Pass these keys to `provideTable({ localization })`:

| Key | Default text | Description |
| --- | --- | --- |
| `noData` | There is no data to display! | Empty table message |
| `loading` | Loading... | Loading indicator |
| `operation` | Operation | Operations column label |
| `filter` | Filter | Filter button and filter label |
| `clearFilter` | Clear | Clear the active filter |
| `applyFilter` | Apply | Apply the selected filter |
| `search` | Search... | Search input placeholder |
| `selectAll` | Select All | Select all enum filter options |
| `from` | From | Start of a range |
| `to` | To | End of a range |
| `trueText` | Yes | Boolean true option |
| `falseText` | No | Boolean false option |
| `opEqual` | Equals | Equal operator |
| `opNotEqual` | Does not equal | Not-equal operator |
| `opContains` | Contains | Contains operator |
| `opStartsWith` | Starts with | Starts-with operator |
| `opEndsWith` | Ends with | Ends-with operator |
| `opGreaterThan` | Greater than | Greater-than operator |
| `opGreaterThanOrEqual` | Greater than or equal | Greater-than-or-equal operator |
| `opLessThan` | Less than | Less-than operator |
| `opLessThanOrEqual` | Less than or equal | Less-than-or-equal operator |
| `opBetween` | Between | Range operator |
| `opIsNull` | Is null | Null-value operator |
| `opIsNotNull` | Is not null | Not-null operator |
| `opIsEmpty` | Is empty | Empty-string operator |
| `opIsNotEmpty` | Is not empty | Non-empty-string operator |

### Pagination localization keys

Pass these keys to `providePagination({ localization })`:

| Key | Default text | Description |
| --- | --- | --- |
| `first` | First | Navigate to the first page |
| `last` | Last | Navigate to the last page |
| `next` | Next | Navigate to the next page |
| `previous` | Previous | Navigate to the previous page |
| `showing` | Showing | Results summary prefix |
| `to` | to | Results summary range separator |
| `of` | of | Results summary total separator |
| `results` | results | Results summary suffix |
| `pageSize` | Page Size | Page-size selector label |

Localization changes built-in UI labels only. It does not automatically translate column titles, row data, custom renderers, API responses, or date/number/currency values. Use your application's translation system, Angular locale utilities, or field formatters for those values.

Localization is provided through the injector where the corresponding provider is registered. If different table instances need different languages, configure separate environment injectors.

## Global configuration

`provideTable` configures table behavior and shared renderer/formatter registries:

```ts
import { provideTable, defineRenderers } from 'ngx-kit/data-table';
import { AvatarCellRenderer, BooleanCellRenderer } from './cell-renderers';

provideTable({
  showRecordNumber: false,
  multiSort: true,
  resizable: true,
  stripedRows: true,
  hoverable: true,
  stickyHeader: true,
  column: { minWidth: 80, maxWidth: 480, defaultWidth: 160 },
  renderers: defineRenderers({
    avatar: AvatarCellRenderer,
    boolean: BooleanCellRenderer,
  }),
});
```

`providePagination` configures the default page size and available page sizes:

```ts
providePagination({
  defaultPageSize: 20,
  pageSizeOptions: [10, 20, 50, 100],
});
```

## Type-safe column definitions

Use `defineRenderers` and `defineFields` to keep renderer names, column keys and renderer inputs type-safe:

```ts
interface Tenant {
  avatarUrl: string;
  name: string;
  isActive: boolean;
}

const renderers = defineRenderers({
  avatar: AvatarCellRenderer,
  boolean: BooleanCellRenderer,
});

const fields = defineFields<Tenant, typeof renderers>(renderers, [
  { column: 'avatarUrl', title: 'User', renderer: 'avatar', rendererInputs: { showName: true } },
  { column: 'name', title: 'Name', sortable: true },
  { column: 'isActive', title: 'Active', renderer: 'boolean', align: 'center' },
]);
```

If `column` is not a property of `Tenant`, `renderer` is not registered, or `rendererInputs` do not match the renderer's inputs, TypeScript reports an error.

## Basic usage

```html
<ngx-table
  [fields]="fields"
  [data]="tenants"
  [totalRecords]="total"
  [pageSize]="20"
  (sortChange)="onSortChange($event)">
</ngx-table>
```

The table is standalone. Import its component in the consuming standalone component.

## Filtering

Filtering is configured per field. Supported types are `text`, `number`, `date`, `boolean` and `enum`. Enable a filter with `filterable: true` or `filterConfig.enabled: true`:

```ts
const fields = defineFields<Tenant, typeof renderers>(renderers, [
  { column: 'name', title: 'Name', filterable: true, filterConfig: { type: 'text' } },
  { column: 'isActive', title: 'Active', filterConfig: { type: 'boolean', enabled: true } },
  {
    column: 'status',
    title: 'Status',
    filterConfig: {
      type: 'enum',
      enabled: true,
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Pending', value: 'pending' },
        { label: 'Disabled', value: 'disabled' },
      ],
    },
  },
]);
```

When enum options are not supplied, options are built from distinct values in the current data. For server-side filtering, listen to `filterChange` or use the `filters` property in lazy-load events.

## Lazy mode (server-side data)

Set `lazy` to `true` when the application/API is responsible for sorting, filtering and pagination. The table emits a `lazyLoad` event whenever the page, sorting or filters change:

```html
<ngx-table
  [fields]="fields"
  [data]="page"
  [totalRecords]="total"
  [lazy]="true"
  (lazyLoad)="fetchPage($event)">
</ngx-table>
```

```ts
fetchPage(event: LazyLoadEvent<Tenant>) {
  // event.pageIndex, event.pageSize, event.first
  // event.sorts, event.sorting, event.filters
  this.api.getTenants(event).subscribe((response) => {
    this.page = response.data;
    this.total = response.total;
  });
}
```

In lazy mode, provide only the current page's rows in `data`; `totalRecords` must be the total number of matching records on the server.

## Custom cell renderers

Register renderers globally with `provideTable({ renderers })`:

```ts
@Component({
  standalone: true,
  selector: 'app-avatar-cell',
  template: `
    <img [src]="value()" />
    <span *ngIf="showName()">{{ row().name }}</span>
  `,
})
export class AvatarCellRenderer implements CellRendererComponent<string, Tenant> {
  value = input.required<string>();
  row = input.required<Tenant>();
  field = input.required<TableFieldBase<Tenant>>();
  showName = input(false);
}
```

A renderer receives `value`, `row` and `field` inputs. Additional inputs can be supplied through the field's `rendererInputs` property.

## Custom cell templates

Use the exported `TableCell` directive to render a cell with an Angular template when a component renderer is not needed. Import the directive in the consuming component:

```ts
@Component({
  standalone: true,
  imports: [NgxTable, TableCell],
  // ...
})
export class TenantListComponent {}
```

Then associate a projected template with the field's `column` key:

```html
<ngx-table [fields]="fields" [data]="tenants" [totalRecords]="total">
  <ng-template ngxTableCell="name" let-row let-value="value">
    <strong>{{ value }}</strong>
    <small>{{ row.email }}</small>
  </ng-template>
</ngx-table>
```

The template context exposes `$implicit`/ `row`, `value`, `rowIndex` and `field`. For a strongly typed template declared directly on a field, use its `cellTemplate` property with an Angular `TemplateRef`.

## Inputs

| Input | Type | Description |
| --- | --- | --- |
| `fields` | `TableField<T, R>[]` | Required column definitions |
| `data` | `readonly T[]` | Required rows for the current page (or all rows in client mode) |
| `totalRecords` | `number` | Required total row count |
| `pageSize` | `number` | Initial page size; defaults to `providePagination` |
| `page` | `number` | Initial page (defaults to 1) |
| `lazy` | `boolean` | Enables server-side mode |
| `loading` | `boolean` | Displays the loading state |
| `showRecordNumber` | `boolean` | Shows a row-number column |
| `multiSort` | `boolean` | Overrides the global multi-sort setting |
| `resizable` | `boolean` | Enables/disables column resizing |
| `height` | `string` | Scroll area's height (defaults to `75dvh`) |
| `trackBy` | `(index, row) => unknown` | Row tracking function |
| `operations` | `TemplateRef` | Optional operations template |
| `operationWidth` / `numWidth` | `number` | Widths of operations and row-number columns |

## Outputs

| Output | Type | Description |
| --- | --- | --- |
| `sortChange` | `SortMeta<T>[]` | Sorting changes |
| `lazyLoad` | `LazyLoadEvent<T>` | Page, sort and filter state in lazy mode |
| `pageChange` | `number` | Current page changes |
| `columnResize` | `{ field: string; width: number }` | A column's resized width |
| `filterChange` | `ColumnFilterState[]` | Active filters after applying/clearing filters |

## Notes

- Client-side mode applies filtering, sorting and pagination to the provided `data` array.
- Lazy mode expects the consumer to perform these operations and return the requested page.
- Multi-column sorting is activated with Ctrl, Shift or Command-click when enabled.
- A field formatter can format displayed values without changing the original row data. A formatter can be an inline function or a key registered in the global formatter map:

```ts
provideTable({
  formatters: {
    activeStatus: (value: boolean) => value ? 'Active' : 'Inactive',
  },
});

// In a field definition:
{ column: 'isActive', title: 'Status', formatter: 'activeStatus' }
```
- Localization is global to the injector where `provideTable` and `providePagination` are registered. Use separate environment injectors if different table instances need different languages.
- Use Angular's locale/formatting utilities or custom formatters for localized dates, numbers and currency; the built-in localization only covers UI labels.

## Dark mode and RTL

Dark mode styles are inherited from the library's theme setup. RTL direction is resolved through ngx-kit core's `DirectionService`. Set the application direction separately from the language labels.
