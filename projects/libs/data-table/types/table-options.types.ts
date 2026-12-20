import { RendererRegistry, TableCellFormatter } from './table-field.types';
import type { TableLocalization } from '../localization/table.localization';

export interface ColumnSizingConfig {
  /** Minimum width (px) applied to resizable columns unless overridden by the column. */
  minWidth: number;
  /** Maximum column width (px). */
  maxWidth: number;
  /** Default width when a column has no explicit width and has not been manually resized. */
  defaultWidth: number;
}

export interface NgxTableOptions {
  showRecordNumber?: boolean;
  /** Enable multi-column sorting with Ctrl/Shift+Click. */
  multiSort?: boolean;
  resizable?: boolean;
  stripedRows?: boolean;
  hoverable?: boolean;
  stickyHeader?: boolean;
  column?: ColumnSizingConfig;
  /** Table labels; only the provided keys override the defaults. */
  localization?: Partial<TableLocalization>;
  /** Global renderer registry. Create it with defineRenderers({...}). */
  renderers?: RendererRegistry;
  formatters?: Readonly<Record<string, TableCellFormatter<any>>>;
}

export type ResolvedTableOptions = Required<
  Omit<NgxTableOptions, 'localization' | 'renderers' | 'formatters'>
> & {
  renderers: RendererRegistry;
  formatters: Readonly<Record<string, TableCellFormatter<any>>>;
  lazy: boolean;
};
