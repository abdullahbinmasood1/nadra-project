import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-6 text-center">
      <div className="mb-10">
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center">
          <span className="text-4xl">🪪</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Digital Citizen ID System
        </h1>
        <p className="text-slate-300 max-w-xl mx-auto">
          A secure platform to apply for, track, and verify your national digital
          identity — inspired by NADRA's citizen registration process.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-4xl">
        <Link
          href="/apply"
          className="bg-white/10 backdrop-blur-lg border border-white/20 hover:border-teal-400 transition rounded-2xl p-6 text-left"
        >
          <div className="text-3xl mb-3">📝</div>
          <h2 className="text-white font-semibold text-lg mb-1">Apply for ID</h2>
          <p className="text-slate-400 text-sm">
            Submit your details to register for a Digital Citizen ID.
          </p>
        </Link>

        <Link
          href="/track"
          className="bg-white/10 backdrop-blur-lg border border-white/20 hover:border-teal-400 transition rounded-2xl p-6 text-left"
        >
          <div className="text-3xl mb-3">🔍</div>
          <h2 className="text-white font-semibold text-lg mb-1">Track Application</h2>
          <p className="text-slate-400 text-sm">
            Check the status of your submitted application using your tracking ID.
          </p>
        </Link>

        <Link
          href="/verify"
          className="bg-white/10 backdrop-blur-lg border border-white/20 hover:border-teal-400 transition rounded-2xl p-6 text-left"
        >
          <div className="text-3xl mb-3">✅</div>
          <h2 className="text-white font-semibold text-lg mb-1">Verify CNIC</h2>
          <p className="text-slate-400 text-sm">
            Confirm the authenticity of a Digital Citizen ID number.
          </p>
        </Link>
      </div>

      <Link
        href="/admin/login"
        className="mt-10 text-slate-400 hover:text-teal-400 text-sm underline"
      >
        Admin Login
      </Link>
    </div>
  );
}