import type { TableColumns } from "../../types";

export interface PureTableBarLocale {
  title?: string;
  loose?: string;
  default?: string;
  compact?: string;
  columnSettings?: string;
  columnDisplay?: string;
  reset?: string;
  refresh?: string;
  density?: string;
  fold?: string;
  unfold?: string;
  fullscreen?: string;
  exitFullscreen?: string;
}

export interface PureTableBarProps {
  title?: string;
  tableRef?: any;
  columns?: Array<TableColumns>;
  isExpandAll?: boolean;
  tableKey?: string | number;
  locale?: PureTableBarLocale;
  formatLabel?: (label: string) => string;
}
