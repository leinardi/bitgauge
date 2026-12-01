/** Data table: condensed caps heads, mono tabular numeric columns, density-aware rows, selected tint. The only `.tbl` markup. */
export interface TableColumn<R = any> {
  key?: string | number;
  /** Header text; also the cell's data-label in the `flip` card list. */
  label?: string;
  /** Header content in place of `label` (a link, a visually hidden name); null for an empty header. */
  head?: React.ReactNode;
  /** Attributes for the <th>: scope, aria-sort, style. */
  headProps?: React.ThHTMLAttributes<HTMLTableCellElement>;
  /** Makes the header a sort button and sets aria-sort; the sorted column (ascending / descending) shows a chevron and the accent colour. */
  sort?: 'none' | 'ascending' | 'descending';
  /** Right-aligned mono tabular column. */
  num?: boolean;
  width?: number | string;
  /** Cell content. @default row[key] */
  render?: (row: R, index: number) => React.ReactNode;
  /** Attributes for the cell: className, style, colSpan. */
  cellProps?: (row: R, index: number) => React.TdHTMLAttributes<HTMLTableCellElement>;
  /** The cell is a <th scope="row"> (row headers, e.g. Compare's metric names). */
  rowHeader?: boolean;
}
export interface TableGroup<R = any> {
  key?: string | number;
  /** The group header, a full-width <th scope="colgroup"> in the one <tbody>. */
  label: React.ReactNode;
  headProps?: React.ThHTMLAttributes<HTMLTableCellElement>;
  rows: R[];
}
export interface TableProps<R = any> {
  columns: TableColumn<R>[];
  rows?: R[];
  /** One <tbody> per group with a header row, in place of `rows`. */
  groups?: TableGroup<R>[];
  /** Row ids (row.id or index) shown with the selected tint. */
  selected?: Array<string | number>;
  onRowClick?: (row: R) => void;
  /** A sortable header was pressed. */
  onSort?: (column: TableColumn<R>) => void;
  /** Attributes for each <tr>: className, style. */
  rowProps?: (row: R, index: number) => React.HTMLAttributes<HTMLTableRowElement>;
  /** aria-label of the table, when no heading names it. */
  label?: string;
  /** table-layout: fixed (column widths from the header). */
  fixed?: boolean;
  /** Becomes a card list below 768 px. */
  flip?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Table(props: TableProps): JSX.Element;
