import {
  TableColumnFilterPlacement,
  TableColumnSortOrders,
  TableColumnSortable,
  TableColumnRenderer,
  TableColumnFixed,
  TableColumnScope,
  TableColumnType,
  TableColumns,
  TableColumn
} from "./table-column";
import { TableProps, PureTableProps, AdaptiveConfig } from "./table-props";
import { TranslatePair, DefaultLanguage, Language } from "./locale";
import { LoadingConfig } from "./loading-config";
import { PaginationProps } from "./pagination";

type PureTableI18nLike = {
  global?: {
    locale?: any;
    getLocaleMessage?: (locale: any) => Record<string, any> | undefined;
  };
  locale?: any;
  getLocaleMessage?: (locale: any) => Record<string, any> | undefined;
};

type Size = "large" | "default" | "small";
type Align = "left" | "center" | "right";
type Effect = "dark" | "light";
type Layout = "fixed" | "auto";
type PureTableInstallOptions = {
  /** 国际化配置。简体中文：`zhCn`、繁体中文：`zhTw`、英语: `en`，也可以传入自定义国际化语言 https://element-plus.org/zh-CN/guide/i18n.html */
  locale?: DefaultLanguage | Language;
  /** 自适应国际化语言，兼容 vue-i18n 与 @nuxtjs/i18n 实例 */
  i18n?: PureTableI18nLike | any;
  /** 是否是服务端渲染 */
  ssr?: boolean;
};

export type {
  TableColumnFilterPlacement,
  PureTableInstallOptions,
  TableColumnSortOrders,
  TableColumnSortable,
  TableColumnRenderer,
  TableColumnScope,
  TableColumnFixed,
  TableColumnType,
  PaginationProps,
  DefaultLanguage,
  PureTableProps,
  AdaptiveConfig,
  TranslatePair,
  LoadingConfig,
  TableColumns,
  TableColumn,
  TableProps,
  Language,
  Layout,
  Effect,
  Align,
  Size
};
