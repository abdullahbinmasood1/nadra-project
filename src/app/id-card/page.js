'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { QRCodeSVG } from 'qrcode.react';

function IdCardContent() {
  const searchParams = useSearchParams();
  const trackingId = searchParams.get('id') || '';

  const [citizen, setCitizen] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCitizen() {
      const res = await fetch(`/api/citizens/track?trackingId=${trackingId}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Not found');
        setLoading(false);
        return;
      }

      if (data.citizen.status !== 'approved') {
        setError('This ID card is not available until the application is approved.');
        setLoading(false);
        return;
      }

      setCitizen(data.citizen);
      setLoading(false);
    }

    if (trackingId) fetchCitizen();
  }, [trackingId]);

  if (loading) {
    return <p className="text-white text-center p-10">Loading ID card...</p>;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
        <div className="bg-red-500/20 border border-red-500 text-red-200 px-6 py-4 rounded-lg max-w-md text-center">
          {error}
        </div>
      </div>
    );
  }

  const dobFormatted = new Date(citizen.dob).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const issueDate = new Date(citizen.updatedAt).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* The ID Card itself */}
        <div className="relative bg-gradient-to-br from-teal-600 via-teal-700 to-slate-800 rounded-2xl shadow-2xl p-6 border border-teal-400/30 overflow-hidden">
          {/* Decorative background pattern */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full"></div>
          <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full"></div>

          <div className="relative flex justify-between items-start mb-6">
            <div>
              <p className="text-teal-100 text-xs tracking-widest">ISLAMIC REPUBLIC STYLE</p>
              <h2 className="text-white font-bold text-lg">Digital Citizen ID</h2>
            </div>
            <div className="text-3xl">🪪</div>
          </div>

          <div className="relative flex gap-4">
            {/* Photo placeholder */}
            <div className="w-24 h-28 bg-white/20 rounded-lg flex items-center justify-center text-4xl border border-white/30 flex-shrink-0">
              👤
            </div>

            <div className="flex-1 space-y-1.5">
              <div>
                <p className="text-teal-100 text-[10px] uppercase tracking-wide">Name</p>
                <p className="text-white font-semibold text-sm leading-tight">{citizen.fullName}</p>
              </div>
              <div>
                <p className="text-teal-100 text-[10px] uppercase tracking-wide">Father Name</p>
                <p className="text-white text-sm leading-tight">{citizen.fatherName}</p>
              </div>
              <div className="flex gap-4">
                <div>
                  <p className="text-teal-100 text-[10px] uppercase tracking-wide">DOB</p>
                  <p className="text-white text-sm">{dobFormatted}</p>
                </div>
                <div>
                  <p className="text-teal-100 text-[10px] uppercase tracking-wide">Gender</p>
                  <p className="text-white text-sm">{citizen.gender}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-5 pt-4 border-t border-white/20 flex justify-between items-end">
            <div>
              <p className="text-teal-100 text-[10px] uppercase tracking-wide">Identity Number</p>
              <p className="text-white font-mono font-bold text-lg tracking-wider">{citizen.cnicNumber}</p>
              <p className="text-teal-100 text-[10px] mt-1">Issued: {issueDate}</p>
            </div>
            <div className="bg-white p-1.5 rounded-lg">
              <QRCodeSVG value={citizen.cnicNumber} size={64} />
            </div>
          </div>
        </div>

        <p className="text-slate-400 text-xs text-center mt-4">
          Scan the QR code or visit the Verify page to confirm authenticity.
        </p>
      </div>
    </div>
  );
}

export default function IdCardPage() {
  return (
    <Suspense fallback={<div className="text-white p-10">Loading...</div>}>
      <IdCardContent />
    </Suspense>
  );
}