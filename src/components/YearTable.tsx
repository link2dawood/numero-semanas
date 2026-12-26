import Link from "next/link";

type YearTableProps = {
  title: string;
  columns: string[];
  rows: { year: number; href: string; cells: string[] }[];
  currentYear: number;
};

/** Compara el mismo dato en todos los años publicados y enlaza cada página. */
export default function YearTable({ title, columns, rows, currentYear }: YearTableProps) {
  return (
    <section className="my-10">
      <h2 className="mb-4 text-xl font-bold text-forest-dark">{title}</h2>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-cream/50 text-left text-muted">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="px-4 py-3 font-medium">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={row.year} className={row.year === currentYear ? "bg-olive/5 font-medium" : ""}>
                <td className="px-4 py-3">
                  {row.year === currentYear ? (
                    <span aria-current="page">{row.year}</span>
                  ) : (
                    <Link href={row.href} className="text-olive-dark underline hover:text-olive">{row.year}</Link>
                  )}
                </td>
                {row.cells.map((cell, index) => (
                  <td key={columns[index + 1]} className="px-4 py-3 text-muted">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
