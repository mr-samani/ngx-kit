import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { NGX_TABLE_CONFIG, NGX_TABLE_I18N } from '../tokens/table-config.token';
import { NgxTableOptions, ResolvedTableOptions } from '../types/table-options.types';
import { NGX_TABLE_CONFIG_DEFAULT } from '../tokens/defaults';
import { TableLocalization } from '../localization/table.localization';

function mergeTableConfig(
  base: ResolvedTableOptions,
  override?: NgxTableOptions,
): ResolvedTableOptions {
  if (!override) return base;
  const tableOptions = { ...override };
  delete tableOptions.localization;
  return {
    ...base,
    ...tableOptions,
    column: { ...base.column, ...override.column },
    renderers: { ...base.renderers, ...override.renderers },
    formatters: { ...base.formatters, ...override.formatters },
  };
}

/**
 * کانفیگ سراسری <ngx-table> شامل رفتار جدول، عرض ستون‌ها، رندررها و متن‌های رابط کاربری.
 *
 * @example
 * provideTable({
 *   renderers: defineRenderers({ avatar: AvatarCellRenderer }),
 *   column: { minWidth: 80, maxWidth: 480, defaultWidth: 160 },
 *   localization: { noData: 'داده‌ای برای نمایش وجود ندارد', loading: 'در حال بارگذاری...' },
 * })
 */
export function provideTable(options?: NgxTableOptions): EnvironmentProviders {
  const localization = { ...new TableLocalization(), ...options?.localization };
  return makeEnvironmentProviders([
    { provide: NGX_TABLE_CONFIG, useValue: mergeTableConfig(NGX_TABLE_CONFIG_DEFAULT, options) },
    { provide: NGX_TABLE_I18N, useValue: localization },
  ]);
}
