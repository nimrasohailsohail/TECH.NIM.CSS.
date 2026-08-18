import React from "react";

export default function Table({ columns, rows, emptyMessage = "Nothing here yet." }) {
  if (!rows || rows.length === 0) {
    return <div className="text-sm text-gray-500 py-8 text-center">{emptyMessage}</div>;
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left">
            {columns.map((col) => (
              <th key={col.key} className="py-2 px-3 font-semibold text-navy-800 whitespace-nowrap">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id || i} className="border-b border-gray-100 hover:bg-navy-50/40">
              {columns.map((col) => (
                <td key={col.key} className="py-2.5 px-3 align-middle">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
