import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { NGX_PAGINATION_CONFIG, NGX_PAGINATION_I18N } from '../tokens/pagination-config.token';
import { NgxPaginationOptions } from '../types/pagination.types';
import { NGX_PAGINATION_CONFIG_DEFAULT } from '../tokens/defaults';
import { PaginationLocalization } from '../localization/pagination.localization';

function mergePaginationConfig(
  base: NgxPaginationOptions,
  override?: Partial<NgxPaginationOptions>,
): NgxPaginationOptions {
  if (!override) return base;
  const paginationOptions = { ...override };
  delete paginationOptions.localization;
  return {
    ...base,
    ...paginationOptions,
  };
}

/**
 * تنظیم پیش‌فرض صفحه‌بندی و متن‌های آن.
 *
 * @example
 * providePagination({
 *   defaultPageSize: 20,
 *   pageSizeOptions: [10, 20, 50],
 *   localization: { first: 'ابتدا', last: 'انتها', next: 'بعدی', previous: 'قبلی' },
 * })
 */
export function providePagination(options?: Partial<NgxPaginationOptions>): EnvironmentProviders {
  const localization = { ...new PaginationLocalization(), ...options?.localization };
  return makeEnvironmentProviders([
    {
      provide: NGX_PAGINATION_CONFIG,
      useValue: mergePaginationConfig(NGX_PAGINATION_CONFIG_DEFAULT, options),
    },
    { provide: NGX_PAGINATION_I18N, useValue: localization },
  ]);
}
