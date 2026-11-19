import { Check } from "lucide-react";

import { COMPARISON } from "@/lib/data";

/** Сравнительная таблица технологий; на мобильных — горизонтальный скролл. */
export default function ComparisonTable() {
  return (
    <div className="no-scrollbar overflow-x-auto rounded-3xl border border-slate-200">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <thead>
          <tr className="bg-slate-50">
            <th className="px-5 py-4 text-left font-semibold text-muted">Критерій</th>
            {COMPARISON.columns.map((col, i) => (
              <th
                key={col}
                className={`px-5 py-4 text-left font-display font-bold ${
                  i === 0 ? "text-gold" : "text-pearl"
                }`}
              >
                {col}
                {i === 0 && (
                  <span className="ml-2 rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-semibold uppercase text-gold">
                    рекомендуємо
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARISON.rows.map((row, ri) => (
            <tr key={row.label} className={ri % 2 ? "bg-white" : ""}>
              <td className="px-5 py-4 font-medium text-silver">{row.label}</td>
              {row.values.map((v, ci) => (
                <td key={ci} className={`px-5 py-4 ${ci === 0 ? "bg-gold/[0.06] font-semibold text-pearl" : "text-muted"}`}>
                  {v === "так" ? <Check className="h-4 w-4 text-gold" /> : v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
