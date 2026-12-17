import type { TableData } from "@/content/types";

/**
 * A plain table for comparisons and price lists. Search engines read tables well,
 * and on small screens each row restacks so nothing scrolls sideways.
 */
export function DataTable({ table }: { table: TableData }) {
  const [labelHead, ...cellHeads] = table.columns;
  return (
    <div className={table.highlightRow === undefined ? "datatable" : "datatable datatable--pick-row"}>
      <table>
        <caption>{table.caption}</caption>
        <thead>
          <tr>
            {labelHead ? <th scope="col">{labelHead}</th> : <td />}
            {cellHeads.map((column, i) => (
              <th key={column} scope="col" className={i === table.highlightColumn ? "is-ours" : undefined}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={row.label} className={r === table.highlightRow ? "is-ours" : undefined}>
              <th scope="row">{row.label}</th>
              {row.cells.map((cell, i) => (
                <td key={i} data-label={cellHeads[i]} className={i === table.highlightColumn ? "is-ours" : undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {table.note ? <p className="datatable__note">{table.note}</p> : null}
    </div>
  );
}
