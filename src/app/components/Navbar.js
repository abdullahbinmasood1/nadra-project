'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const isAdminRoute = pathname.startsWith('/admin');
  const isLoginPage = pathname === '/admin/login';

  const links = isAdminRoute
    ? [{ href: '/admin/dashboard', label: 'Dashboard' }]
    : [
        { href: '/apply', label: 'Apply' },
        { href: '/track', label: 'Track' },
        { href: '/verify', label: 'Verify' },
      ];

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  }

  return (
    <nav className="bg-slate-900/80 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-white font-bold text-lg">
          <span>🪪</span>
          <span>Digital Citizen ID</span>
        </Link>

        <div className="flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition ${
                pathname === link.href
                  ? 'text-teal-400'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}

          {!isAdminRoute && (
            <Link
              href="/admin/login"
              className="text-sm text-slate-400 hover:text-teal-400 underline"
            >
              Admin
            </Link>
          )}

          {isAdminRoute && !isLoginPage && (
            <button
              onClick={handleLogout}
              className="bg-red-500/20 hover:bg-red-500/30 border border-red-500 text-red-300 text-sm font-semibold px-4 py-1.5 rounded-lg transition"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}