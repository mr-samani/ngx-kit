import type { PaginationLocalization } from '../localization/pagination.localization';

export interface NgxPaginationOptions {
  pageSizeOptions: number[];
  defaultPageSize: number;
  /** متن‌های قابل ترجمه‌ی صفحه‌بندی؛ فقط کلیدهای ارسال‌شده جایگزین می‌شوند. */
  localization?: Partial<PaginationLocalization>;
}
