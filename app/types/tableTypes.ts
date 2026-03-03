export type TableCell = {
  label?: string;
  rowSpan?: number;
  colSpan?: number;
};

export type TableHeaderColumn = {
  name: string;
  rowSpan?: number;
  colSpan?: number;
  shouldRotateTextLeft?: boolean;
};

export type TableSubHeaderColumn = {
  name: string;
  rowSpan?: number;
  colSpan?: number;
  shouldRotateTextLeft?: boolean;
};

export type TableRowData = {
  id: string | number;
  rowData: TableCell[];
};

export type HeaderProps = {
  headerData: TableHeaderColumn[];
};

export type SubHeaderProps = {
  subHeaderData: TableSubHeaderColumn[];
};

export type TableRowsProps = {
  rowsData: TableRowData[];
};
