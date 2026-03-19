'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const hoy = new Date().toLocaleDateString('es-PE', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <header className="bg-[#1a3a5c] text-white shadow-lg flex-shrink-0">

      {/* ── FRANJA SUPERIOR: Logo + Título + Fecha ── */}
      <div className="border-b-4 border-[#c0392b]">
        <div className="max-w-screen-2xl mx-auto px-6 py-3 flex items-center justify-between gap-4">

          {/* Logo + Nombre */}
          <div className="flex items-center gap-4">
            {/* Escudo simplificado colores Perú */}
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-md flex-shrink-0 overflow-hidden">
              <svg viewBox="0 0 80 80" className="w-12 h-12">
                {/* Franja izquierda roja */}
                <rect x="0" y="0" width="27" height="80" fill="#c0392b" />
                {/* Franja central blanca */}
                <rect x="27" y="0" width="26" height="80" fill="white" />
                {/* Franja derecha roja */}
                <rect x="53" y="0" width="27" height="80" fill="#c0392b" />
                {/* Escudo central */}
                <ellipse cx="40" cy="40" rx="14" ry="16" fill="#1a3a5c" />
                <text x="40" y="45" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">PERÚ</text>
              </svg>
            </div>

            <div>
              <div className="text-[10px] text-gray-300 uppercase tracking-[0.2em] mb-0.5">
                República del Perú — RENIEC
              </div>
              <div className="text-xl font-black uppercase leading-tight tracking-wide">
                Sistema de Consulta
              </div>
              <div className="text-sm font-bold text-yellow-300 uppercase tracking-widest">
                Padrón Electoral
              </div>
            </div>
          </div>

          {/* Fecha */}
          <div className="hidden md:block text-right border-l border-white/20 pl-6">
            <div className="text-[10px] text-gray-300 uppercase tracking-widest">Fecha del sistema</div>
            <div className="text-sm font-semibold capitalize mt-0.5">{hoy}</div>
          </div>
        </div>
      </div>

      {/* ── NAVEGACIÓN ── */}
      <nav className="bg-[#122a45]">
        <div className="max-w-screen-2xl mx-auto px-6 flex items-center gap-1">
          <NavLink href="/" activo={pathname === '/'} label="🔍 Consulta Padrón" />
          <div className="ml-auto text-[10px] text-gray-400 py-2 pr-1 hidden md:block italic">
            Uso interno — Acceso restringido
          </div>
        </div>
      </nav>
    </header>
  );
}

function NavLink({ href, activo, label }: { href: string; activo: boolean; label: string }) {
  return (
    <Link
      href={href}
      className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
        activo
          ? 'bg-[#c0392b] text-white'
          : 'text-gray-300 hover:bg-[#1a3a5c] hover:text-white'
      }`}
    >
      {label}
    </Link>
  );
}
