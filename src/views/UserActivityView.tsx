import React from 'react';
import { useApp } from '../context/AppContext';
import { UserActivityEntry } from '../types';

export const UserActivityView: React.FC = () => {
  const { userActivityLog } = useApp();

  return (
    <div className="p-6 sm:p-8 text-primary">
      <div className="mb-5">
        <h2 className="text-xl font-medium tracking-[-0.02em] text-primary">User activity log</h2>
        <p className="text-xs text-secondary mt-1">
          Authentication and workspace sign-in activity across the network.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-hairline surface-page">
        <table className="w-full text-xs sm:text-sm border-collapse">
          <thead className="surface-raised border-b border-hairline text-muted">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Date / time</th>
              <th className="text-left px-4 py-3 font-medium">User</th>
              <th className="text-left px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {userActivityLog.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-xs text-muted">
                  No user activity recorded yet.
                </td>
              </tr>
            ) : (
              userActivityLog.map((entry: UserActivityEntry, index: number) => (
                <tr
                  key={`${entry.timestamp}-${index}`}
                  className="border-b border-hairline last:border-b-0 hover:bg-[var(--bg-raised)]/60 transition-colors"
                >
                  <td className="px-4 py-3 font-mono text-xs text-muted tabular-nums whitespace-nowrap">
                    {new Date(entry.timestamp).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-medium text-primary whitespace-nowrap">{entry.username}</td>
                  <td className="px-4 py-3 text-secondary">{entry.action}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
