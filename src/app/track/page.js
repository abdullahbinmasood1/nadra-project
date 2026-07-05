'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function TrackContent() {
  const searchParams = useSearchParams();
  const idFromUrl = searchParams.get('id') || '';

  const [trackingId, setTrackingId] = useState(idFromUrl);
  const [citizen, setCitizen] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setCitizen(null);

    const res = await fetch(`/api/citizens/track?trackingId=${trackingId}`);
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || 'Not found');
      return;
    }
    setCitizen(data.citizen);
  }

  useEffect(() => {
    if (idFromUrl) {
      handleSearch({ preventDefault: () => {} });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function statusColor(status) {
    if (status === 'approved') return 'text-green-400 bg-green-500/20 border-green-500';
    if (status === 'rejected') return 'text-red-400 bg-red-500/20 border-red-500';
    return 'text-yellow-400 bg-yellow-500/20 border-yellow-500';
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-white mb-2">Track Your Application</h1>
        <p className="text-slate-300 mb-6">Enter your tracking ID to check your status.</p>

        <form onSubmit={handleSearch} className="flex gap-3 mb-6">
          <input
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            placeholder="e.g. TRK-A1B2C3D4"
            required
            className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-teal-500 hover:bg-teal-400 transition text-white font-semibold px-6 py-2 rounded-lg disabled:opacity-50"
          >
            {loading ? '...' : 'Search'}
          </button>
        </form>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {citizen && (
          <div className="bg-white/5 border border-white/20 rounded-xl p-6 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Status</span>
              <span className={`px-3 py-1 rounded-full border text-sm font-semibold ${statusColor(citizen.status)}`}>
                {citizen.status.toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Full Name</span>
              <span className="text-white">{citizen.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Father Name</span>
              <span className="text-white">{citizen.fatherName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Tracking ID</span>
              <span className="text-white">{citizen.trackingId}</span>
            </div>
            {citizen.cnicNumber && (
              <>
                <div className="flex justify-between">
                  <span className="text-slate-400">CNIC Number</span>
                  <span className="text-teal-300 font-semibold">{citizen.cnicNumber}</span>
                </div>
                <a
                  href={`/id-card?id=${citizen.trackingId}`}
                  className="block text-center bg-teal-500 hover:bg-teal-400 transition text-white font-semibold py-2 rounded-lg mt-4"
                >
                  View Digital ID Card
                </a>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="text-white p-10">Loading...</div>}>
      <TrackContent />
    </Suspense>
  );
}