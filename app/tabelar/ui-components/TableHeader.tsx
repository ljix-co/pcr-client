import { useTranslation } from "@/app/i18n/TranslationProvider";
import { snakeCase } from "change-case";

type HeaderData = {
    colSpan?: number,
    rowSpan?: number,
    name: string,
    shouldRotateTextLeft: boolean
}
type HeaderProps = {
    headerData: Array<HeaderData>
}

export function TableHeader({headerData}: HeaderProps) {
  const { t } = useTranslation();

  return (
            <tr className="bg-slate-900/50">
            {headerData.map((column, index) => (
                <td 
                    key={index}
                    rowSpan={column.rowSpan || 1}
                    colSpan={column.colSpan || 1}
                    className="border-b border-r border-slate-600/40 px-3 py-3 text-center font-semibold"
                >
                    {column.shouldRotateTextLeft
                    ? <span className="[writing-mode:vertical-rl] rotate-180 text-xs font-semibold tracking-wider text-slate-100 uppercase">
                        {t(`tabular_view.header.${snakeCase(column.name)}`)}
                    </span>
                    : t(`tabular_view.header.${snakeCase(column.name)}`)}
                </td>
            ))}
            </tr>
    )
}
