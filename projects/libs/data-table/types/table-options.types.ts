import { RendererRegistry, TableCellFormatter } from './table-field.types';
import type { TableLocalization } from '../localization/table.localization';

export interface ColumnSizingConfig {
  /** حداقل عرض (px) که برای همه‌ی ستون‌های resizable اعمال می‌شود مگر این‌که ستون خودش override کند. */
  minWidth: number;
  /** حداکثر عرض (px). */
  maxWidth: number;
  /** عرض پیش‌فرض وقتی ستون width مشخص نکرده و کاربر هم دستی ریسایز نکرده. */
  defaultWidth: number;
}

export interface NgxTableOptions {
  showRecordNumber?: boolean;
  /** فعال‌سازی سورت چندستونه با Ctrl/Shift+Click. */
  multiSort?: boolean;
  resizable?: boolean;
  stripedRows?: boolean;
  hoverable?: boolean;
  stickyHeader?: boolean;
  column?: ColumnSizingConfig;
  /** متن‌های قابل ترجمه‌ی جدول؛ فقط کلیدهای ارسال‌شده جایگزین می‌شوند. */
  localization?: Partial<TableLocalization>;
  /** رجیستری رندررهای سراسری. با defineRenderers({...}) بسازید. */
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
