import type { PaginationLocalization } from '../localization/pagination.localization';

export interface NgxPaginationOptions {
  pageSizeOptions: number[];
  defaultPageSize: number;
  /** Pagination labels; only the provided keys override the defaults. */
  localization?: Partial<PaginationLocalization>;
}
