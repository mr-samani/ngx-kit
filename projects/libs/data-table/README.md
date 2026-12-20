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

All built-in table, filter and pagination labels can be localized through the `localization` option. The default language is English. You only need to override the labels you want to change; unspecified labels keep their English defaults.

Configure table and pagination labels independently:

```ts
// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideTable, providePagination } from 'ngx-kit/data-table';

export const appConfig: ApplicationConfig = {
  providers: [
    provideTable({
      localization: {
        noData: 'داده‌ای برای نمایش وجود ندارد',
        loading: 'در حال بارگذاری...',
        operation: 'عملیات',
        filter: 'فیلتر',
        clearFilter: 'پاک کردن',
        applyFilter: 'اعمال فیلتر',
        search: 'جستجو...',
        selectAll: 'انتخاب همه',
        from: 'از',
        to: 'تا',
        trueText: 'بله',
        falseText: 'خیر',
        opEqual: 'برابر با',
        opNotEqual: 'مخالف با',
        opContains: 'شامل',
        opStartsWith: 'شروع می‌شود با',
        opEndsWith: 'پایان می‌یابد با',
        opGreaterThan: 'بزرگ‌تر از',
        opGreaterThanOrEqual: 'بزرگ‌تر یا مساوی',
        opLessThan: 'کوچک‌تر از',
        opLessThanOrEqual: 'کوچک‌تر یا مساوی',
        opBetween: 'بین',
        opIsNull: 'تهی است',
        opIsNotNull: 'تهی نیست',
        opIsEmpty: 'خالی است',
        opIsNotEmpty: 'خالی نیست',
      },
    }),
    providePagination({
      localization: {
        first: 'اولین',
        last: 'آخرین',
        next: 'بعدی',
        previous: 'قبلی',
        showing: 'نمایش',
        to: 'تا',
        of: 'از',
        results: 'مورد',
        pageSize: 'تعداد در صفحه',
      },
    }),
  ],
};
```

Localization options are typed, so misspelled or unknown keys are caught by TypeScript. Partial overrides are supported. For example:

```ts
provideTable({
  localization: { noData: 'رکوردی یافت نشد' },
});
```

### Localization keys

**Table and filter — `provideTable({ localization })`**

| Key | Default English text | Used for |
| --- | --- | --- |
| `noData` | There is no data to display! | Empty table state |
| `loading` | Loading... | Loading indicator |
| `operation` | Operation | Operations column and cell label |
| `filter` | Filter | Filter button and operator label |
| `clearFilter` | Clear | Clear-filter action |
| `applyFilter` | Apply | Apply-filter action |
| `search` | Search... | Text, number and enum search placeholders |
| `selectAll` | Select All | Enum filter select-all option |
| `from` / `to` | From / to | Range labels |
| `trueText` / `falseText` | Yes / No | Boolean filter options |
| `opEqual` / `opNotEqual` | Equals / Does not equal | Equality operators |
| `opContains` | Contains | Contains operator |
| `opStartsWith` / `opEndsWith` | Starts with / Ends with | Text operators |
| `opGreaterThan` / `opGreaterThanOrEqual` | Greater than / Greater than or equal | Numeric/date operators |
| `opLessThan` / `opLessThanOrEqual` | Less than / Less than or equal | Numeric/date operators |
| `opBetween` | Between | Range operator |
| `opIsNull` / `opIsNotNull` | Is null / Is not null | Null operators |
| `opIsEmpty` / `opIsNotEmpty` | Is empty / Is not empty | Empty-string operators |

**Pagination — `providePagination({ localization })`**

| Key | Default English text |
| --- | --- |
| `first` | First |
| `last` | Last |
| `next` | Next |
| `previous` | Previous |
| `showing` | Showing |
| `to` | to |
| `of` | of |
| `results` | results |
| `pageSize` | Page Size |

Localization changes labels only. It does not automatically set the document's `lang` or `dir` attributes, or translate your column titles, row values, custom renderers, API data, or date/number formats.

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
