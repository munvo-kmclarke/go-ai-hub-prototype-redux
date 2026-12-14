import React from 'react';
import { useApp } from '../context/AppContext';
import { ChangeLogEntry } from '../types';

export const ChangeLogView: React.FC = () => {
  const { changeLog } = useApp();

  return (
    <div className="p-6 sm:p-8 text-primary">
      <div className="mb-5">
        <h2 className="text-xl font-medium tracking-[-0.02em] text-primary">Site change log</h2>
        <p className="text-xs text-secondary mt-1">
          Recent editorial updates published across hub sections.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-hairline surface-page">
        <table className="w-full text-xs sm:text-sm border-collapse">
          <thead className="surface-raised border-b border-hairline text-muted">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Date / time</th>
              <th className="text-left px-4 py-3 font-medium">Admin</th>
              <th className="text-left px-4 py-3 font-medium">Page</th>
              <th className="text-left px-4 py-3 font-medium">Details</th>
            </tr>
          </thead>
          <tbody>
            {changeLog.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-xs text-muted">
                  No change log entries recorded yet.
                </td>
              </tr>
            ) : (
              changeLog.map((entry: ChangeLogEntry, index: number) => (
                <tr
                  key={`${entry.timestamp}-${index}`}
                  className="border-b border-hairline last:border-b-0 hover:bg-[var(--bg-raised)]/60 transition-colors"
                >
                  <td className="px-4 py-3 font-mono text-xs text-muted tabular-nums whitespace-nowrap">
                    {new Date(entry.timestamp).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-medium text-primary whitespace-nowrap">{entry.admin}</td>
                  <td className="px-4 py-3 text-secondary whitespace-nowrap">{entry.page}</td>
                  <td className="px-4 py-3 text-secondary">{entry.details}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
