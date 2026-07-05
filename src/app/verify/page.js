'use client';

import { useState } from 'react';

export default function VerifyPage() {
  const [cnicNumber, setCnicNumber] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function handleVerify(e) {
    e.preventDefault();
    setLoading(true);
    setSearched(true);

    const res = await fetch(`/api/citizens/verify?cnicNumber=${encodeURIComponent(cnicNumber)}`);
    const data = await res.json();
    setResult(data);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-white mb-2">Verify Digital ID</h1>
        <p className="text-slate-300 mb-6">Enter a CNIC number to confirm its authenticity.</p>

        <form onSubmit={handleVerify} className="flex gap-3 mb-6">
          <input
            value={cnicNumber}
            onChange={(e) => setCnicNumber(e.target.value)}
            placeholder="e.g. 12345-1234567-1"
            required
            className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-teal-500 hover:bg-teal-400 transition text-white font-semibold px-6 py-2 rounded-lg disabled:opacity-50"
          >
            {loading ? '...' : 'Verify'}
          </button>
        </form>

        {searched && !loading && result && result.valid && (
          <div className="bg-green-500/20 border border-green-500 rounded-xl p-6 space-y-2">
            <p className="text-green-300 font-semibold mb-2">✅ Valid Digital ID</p>
            <div className="flex justify-between">
              <span className="text-slate-400">Full Name</span>
              <span className="text-white">{result.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Father Name</span>
              <span className="text-white">{result.fatherName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">CNIC Number</span>
              <span className="text-white">{result.cnicNumber}</span>
            </div>
          </div>
        )}

        {searched && !loading && result && !result.valid && (
          <div className="bg-red-500/20 border border-red-500 rounded-xl p-6">
            <p className="text-red-300 font-semibold">❌ Invalid or Unrecognized CNIC</p>
            <p className="text-red-200 text-sm mt-1">
              This CNIC number does not match any approved digital ID.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}