import type { TableRowsProps } from "@/app/types/tableTypes";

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
