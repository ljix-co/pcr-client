type TableRowData = {
  id: string | number;
  rowData: Array<{
    label?: string | undefined,
    rowSpan?: number | undefined,
    colSpan?: number | undefined
  }>
};

type TableRowsProps = {
  rowsData: TableRowData[];
};

export function TableRows({ rowsData }: TableRowsProps) {
  return (
    <>
      {rowsData.map((row, index) => (
        <tr key={`${row.id}-${index}`} className="hover:bg-slate-700/20">
        { row.rowData.map((singleRow, singleRowIndex) => (
          <td
          key={singleRowIndex}
          className="border-b border-r border-slate-700/30 px-3 py-2 text-center"
          rowSpan={singleRow.rowSpan}
          colSpan={singleRow.colSpan}
         >
            {singleRow.label}
         </td>
         ))}
         </tr>
      ))}
    </>
  );
}
