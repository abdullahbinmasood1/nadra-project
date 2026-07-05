'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [citizens, setCitizens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionId, setActionId] = useState(null);

  async function loadCitizens() {
    setLoading(true);
    const res = await fetch('/api/admin/citizens');

    if (res.status === 401) {
      router.push('/admin/login');
      return;
    }

    const data = await res.json();
    setCitizens(data.citizens || []);
    setLoading(false);
  }

  useEffect(() => {
    loadCitizens();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function updateStatus(id, status) {
    setActionId(id);
    setError('');

    const res = await fetch(`/api/admin/citizens/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });

    setActionId(null);

    if (!res.ok) {
      setError('Failed to update status');
      return;
    }

    loadCitizens();
  }   

  function statusBadge(status) {
    if (status === 'approved') return 'text-green-400 bg-green-500/20 border-green-500';
    if (status === 'rejected') return 'text-red-400 bg-red-500/20 border-red-500';
    return 'text-yellow-400 bg-yellow-500/20 border-yellow-500';
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-slate-300">Manage citizen ID applications</p>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white text-sm">
            Total: {citizens.length}
          </div>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <p className="text-slate-300">Loading applications...</p>
        ) : citizens.length === 0 ? (
          <p className="text-slate-300">No applications yet.</p>
        ) : (
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-5 py-3 text-slate-300 text-sm">Full Name</th>
                  <th className="px-5 py-3 text-slate-300 text-sm">Father Name</th>
                  <th className="px-5 py-3 text-slate-300 text-sm">Phone</th>
                  <th className="px-5 py-3 text-slate-300 text-sm">Tracking ID</th>
                  <th className="px-5 py-3 text-slate-300 text-sm">Status</th>
                  <th className="px-5 py-3 text-slate-300 text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {citizens.map((c) => (
                  <tr key={c.id} className="border-t border-white/10">
                    <td className="px-5 py-4 text-white">{c.fullName}</td>
                    <td className="px-5 py-4 text-slate-300">{c.fatherName}</td>
                    <td className="px-5 py-4 text-slate-300">{c.phone}</td>
                    <td className="px-5 py-4 text-slate-300">{c.trackingId}</td>
                    <td className="px-5 py-4">
                      <span className={`px-3 py-1 rounded-full border text-xs font-semibold ${statusBadge(c.status)}`}>
                        {c.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {c.status === 'pending' ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateStatus(c.id, 'approved')}
                            disabled={actionId === c.id}
                            className="bg-green-500 hover:bg-green-400 text-white text-xs font-semibold px-3 py-1.5 rounded-lg disabled:opacity-50"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => updateStatus(c.id, 'rejected')}
                            disabled={actionId === c.id}
                            className="bg-red-500 hover:bg-red-400 text-white text-xs font-semibold px-3 py-1.5 rounded-lg disabled:opacity-50"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-slate-500 text-xs">No action needed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}