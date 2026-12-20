import { InputSignal, TemplateRef, Type } from '@angular/core';
import type { ColumnFilterConfig } from './filter.type';

// ----------------------------------------------------------------------------
// Base contract implemented by every cell renderer.
// The table always provides value/row/field. Any additional renderer inputs
// are inferred automatically and type-checked through the column's rendererInputs.
// ----------------------------------------------------------------------------
export interface CellRendererComponent<TValue = unknown, TRow extends object = object> {
  value: InputSignal<TValue>;
  row: InputSignal<TRow>;
  field: InputSignal<TableFieldBase<TRow>>;
}

export type RendererRegistry = Readonly<Record<string, Type<CellRendererComponent<any, any>>>>;

/**
 * Identity helper that preserves full type inference for a renderer registry.
 * Reuse the same object in provideTable({ renderers }) and defineFields(renderers, ...)
 * to type-check renderer keys and additional renderer inputs across the project.
 */
export function defineRenderers<R extends RendererRegistry>(registry: R): R {
  return registry;
}

// ----------------------------------------------------------------------------
// Infer additional renderer inputs directly from the component class. Consumers
// do not need to declare these input types a second time. Only public, zero-argument
// callable members (InputSignal/Signal-shaped members) are considered. TypeScript
// excludes protected/private members from keyof. Keep internal computed/derived
// members protected so they are not exposed as configurable inputs. Public methods
// without arguments may also be inferred; keep such methods protected/private.
// ----------------------------------------------------------------------------
type InstanceOf<C> = C extends Type<infer I> ? I : never;
type UnwrapSignal<S> = S extends () => infer V ? V : never;

export type RendererExtraInputs<C extends Type<any>> = {
  [
    K in keyof InstanceOf<C> as K extends 'value' | 'row' | 'field'
      ? never
      : InstanceOf<C>[K] extends () => any
        ? K
        : never
  ]?: UnwrapSignal<InstanceOf<C>[K]>;
};

// ----------------------------------------------------------------------------
// Column definitions
// ----------------------------------------------------------------------------
export type ColumnAlign = 'start' | 'center' | 'end';

export type TableCellFormatter<T extends object = object> = (
  value: any,
  row: T,
  field: TableFieldBase<T>,
) => any;

export interface CellTemplateContext<T extends object> {
  $implicit: T;
  row: T;
  value: unknown;
  rowIndex: number;
  field: TableFieldBase<T>;
}

/** Shared base shape for all columns, with or without a renderer. */
export interface TableFieldBase<T extends object, K extends keyof T = keyof T> {
  column: Extract<keyof T, string>;
  title: string;
  /**
   * عرضِ این ستون. عدد یعنی پیکسل (`160` = `160px`)؛ رشته یعنی هر مقدار
   * معتبرِ CSS length برای flex-basis (`'20%'`, `'12rem'`, ...). اگه اصلاً
   * ندید، این ستون flex می‌شه (`flex: 1 1 0`) و فضای باقی‌مونده‌ی جدول رو پر
   * می‌کنه — دقیقاً برخلافِ ستون‌هایی که width دارن (که `flex: 0 0 <width>`
   * می‌گیرن و ثابت می‌مونن).
   */
  width?: number | string;
  minWidth?: number;
  maxWidth?: number;
  resizable?: boolean;
  sortable?: boolean;
  wrap?: boolean;
  align?: ColumnAlign;
  prefix?: string;
  formatter?: string | TableCellFormatter<T>;
  filterable?: boolean;
  filterConfig?: ColumnFilterConfig<T[K]>;
}

/** Column without a renderer (plain text, formatter, or manually assigned cellTemplate). */
export interface PlainTableField<T extends object> extends TableFieldBase<T> {
  renderer?: undefined;
  rendererInputs?: undefined;
  cellTemplate?: TemplateRef<CellTemplateContext<T>>;
}

/** Column using a renderer from registry R; rendererInputs are exactly that renderer's extra inputs. */
export type RenderedTableField<T extends object, R extends RendererRegistry> = {
  [K in keyof R]: TableFieldBase<T> & {
    renderer: K;
    rendererInputs?: RendererExtraInputs<R[K]>;
    cellTemplate?: undefined;
  };
}[keyof R];

export type TableField<T extends object, R extends RendererRegistry = {}> =
  PlainTableField<T> | RenderedTableField<T, R>;

/**
 * Identity helper for defining columns with full type inference and type-checking
 * against both the row model (T) and renderer registry (R).
 *
 * @example
 * const renderers = defineRenderers({ avatar: AvatarCellRenderer, boolean: BooleanCellRenderer });
 *
 * const fields = defineFields<Tenant, typeof renderers>(renderers, [
 *   { column: 'avatarUrl', title: 'User', renderer: 'avatar', rendererInputs: { showName: true } }, // valid
 *   { column: 'avatarUrl', title: 'User', renderer: 'avatar', rendererInputs: { showName: 'x' } }, // invalid: must be boolean
 *   { column: 'isActive', title: 'Active', renderer: 'bool' }, // invalid: unknown registry key
 *   { column: 'ageXYZ', title: 'Age' }, // invalid: not a Tenant property
 * ]);
 */
export function defineFields<T extends object, R extends RendererRegistry = {}>(
  _renderers: R,
  fields: TableField<T, R>[],
): TableField<T, R>[] {
  return fields;
}
