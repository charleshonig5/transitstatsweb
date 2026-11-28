interface Row {
  name: string;
  value: string;
}

interface DataTableProps {
  /** Column headings: the name column, then the value column. */
  columns: [string, string];
  rows: Row[];
}

/* A two-column table for articles. It is the stat tile's card (StatGrid)
   stretched over several rows: the same white card, corner, shadow and
   padding, the tile label's type for the headings, the tile value's bold
   brand colour for the figures, and the bar chart's track tint for the
   lines between rows. */
export default function DataTable({ columns, rows }: DataTableProps) {
  return (
    <div className="my-6 overflow-hidden rounded-[10px] bg-white shadow-[0_0_30px_rgba(0,0,0,0.08)]">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th
              scope="col"
              className="px-3 py-2.5 text-left text-[11px] font-medium leading-tight text-dark/60 sm:px-4 sm:py-3 sm:text-xs"
            >
              {columns[0]}
            </th>
            <th
              scope="col"
              className="px-3 py-2.5 text-right text-[11px] font-medium leading-tight text-dark/60 sm:px-4 sm:py-3 sm:text-xs"
            >
              {columns[1]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-t border-dark/5">
              <th
                scope="row"
                className="px-3 py-2.5 text-left font-medium text-dark sm:px-4 sm:py-3"
              >
                {row.name}
              </th>
              <td className="px-3 py-2.5 text-right font-bold text-brand sm:px-4 sm:py-3">
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
