'use client';
import { Persona, calcularEdad } from '@/lib/api';

interface Props {
  data: Persona[];
  total: number;
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
  onSelect: (p: Persona) => void;
  onExportar: () => void;
  loading: boolean;
}

export default function ResultsTable({
  data, total, page, totalPages, onPageChange, onSelect, onExportar, loading
}: Props) {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">

      {/* ── BARRA SUPERIOR DE RESULTADOS ── */}
      <div className="bg-white border-b border-gray-200 px-5 py-3 flex items-center justify-between flex-shrink-0">
        <div>
          {loading ? (
            <span className="text-sm text-gray-400 flex items-center gap-2">
              <span className="animate-spin inline-block w-4 h-4 border-2 border-[#1a3a5c] border-t-transparent rounded-full" />
              Buscando resultados...
            </span>
          ) : (
            <div>
              <span className="text-sm font-semibold text-gray-700">Se encontraron </span>
              <span className="text-lg font-bold text-[#c0392b]">{total.toLocaleString('es-PE')}</span>
              <span className="text-sm font-semibold text-gray-700"> persona{total !== 1 ? 's' : ''}</span>
              {total > 0 && (
                <span className="ml-3 text-xs text-gray-400 italic">
                  — Haz clic en una fila para ver todos los datos
                </span>
              )}
            </div>
          )}
        </div>

        <button
          onClick={onExportar}
          disabled={loading || total === 0}
          title={total === 0 ? 'Primero realiza una búsqueda' : 'Descargar resultados en Excel'}
          className="btn-danger text-xs flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed py-2"
        >
          <span>📥</span> Exportar a Excel
        </button>
      </div>

      {/* ── TABLA ── */}
      <div className="overflow-auto flex-1">
        <table className="w-full text-sm border-collapse">
          <thead className="sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="table-header w-10">#</th>
              <th className="table-header">DNI</th>
              <th className="table-header">Nombres</th>
              <th className="table-header">Ap. Paterno</th>
              <th className="table-header">Ap. Materno</th>
              <th className="table-header text-center">Edad</th>
              <th className="table-header text-center">Sexo</th>
              <th className="table-header">Estado Civil</th>
              <th className="table-header">Distrito</th>
              <th className="table-header">Provincia</th>
              <th className="table-header">Departamento</th>
              <th className="table-header text-center w-16">Ver</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={12} className="text-center py-20 text-gray-400">
                  <div className="flex flex-col items-center gap-3">
                    <div className="animate-spin w-10 h-10 border-4 border-[#1a3a5c] border-t-transparent rounded-full" />
                    <span className="text-base">Cargando resultados...</span>
                  </div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={12} className="text-center py-20 text-gray-400">
                  <div className="text-5xl mb-4">🔍</div>
                  <div className="font-bold text-base text-gray-600">No se encontraron resultados</div>
                  <div className="text-sm mt-2 text-gray-400">
                    Intenta con otros términos o revisa los filtros aplicados
                  </div>
                </td>
              </tr>
            ) : (
              data.map((p, i) => {
                const edad = calcularEdad(p.fecha_nac);
                return (
                  <tr
                    key={p.id}
                    className={`${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 cursor-pointer transition-colors group border-b border-gray-100`}
                    onClick={() => onSelect(p)}
                    title="Clic para ver datos completos"
                  >
                    <td className="px-3 py-2.5 text-gray-400 text-xs">{(page - 1) * 50 + i + 1}</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-[#1a3a5c] text-sm">{p.dni}</td>
                    <td className="px-3 py-2.5 font-semibold text-gray-800">{p.nombres}</td>
                    <td className="px-3 py-2.5 text-gray-700">{p.ap_pat}</td>
                    <td className="px-3 py-2.5 text-gray-700">{p.ap_mat}</td>
                    <td className="px-3 py-2.5 text-center text-gray-600">{edad > 0 ? edad : '—'}</td>
                    <td className="px-3 py-2.5 text-center">
                      {String(p.sexo) === '1' ? (
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700">♂ Masculino</span>
                      ) : String(p.sexo) === '2' ? (
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-pink-100 text-pink-700">♀ Femenino</span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-xs text-gray-600">{p.est_civil || '—'}</td>
                    <td className="px-3 py-2.5 text-xs text-gray-600">{p.dist || '—'}</td>
                    <td className="px-3 py-2.5 text-xs text-gray-600">{p.prov || '—'}</td>
                    <td className="px-3 py-2.5 text-xs font-bold text-[#1a3a5c]">{p.dept || '—'}</td>
                    <td className="px-3 py-2.5 text-center">
                      <span className="text-[#1a3a5c] opacity-0 group-hover:opacity-100 transition-opacity text-base" title="Ver datos completos">
                        👁
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ── PAGINACIÓN ── */}
      {totalPages > 1 && (
        <div className="bg-white border-t border-gray-200 px-5 py-3 flex items-center justify-between flex-shrink-0">
          <div className="text-xs text-gray-500">
            Página <strong>{page}</strong> de <strong>{totalPages}</strong>
            <span className="ml-2 text-gray-400">({total.toLocaleString('es-PE')} resultados totales)</span>
          </div>
          <div className="flex gap-1">
            <PagBtn onClick={() => onPageChange(1)} disabled={page === 1} label="«" title="Primera página" />
            <PagBtn onClick={() => onPageChange(page - 1)} disabled={page === 1} label="‹" title="Página anterior" />

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const start = Math.max(1, Math.min(page - 2, totalPages - 4));
              const p = start + i;
              return (
                <button
                  key={p}
                  onClick={() => onPageChange(p)}
                  className={`px-3 py-1.5 text-xs font-semibold border rounded transition-colors ${
                    p === page
                      ? 'bg-[#1a3a5c] text-white border-[#1a3a5c]'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50'
                  }`}
                >
                  {p}
                </button>
              );
            })}

            <PagBtn onClick={() => onPageChange(page + 1)} disabled={page === totalPages} label="›" title="Página siguiente" />
            <PagBtn onClick={() => onPageChange(totalPages)} disabled={page === totalPages} label="»" title="Última página" />
          </div>
        </div>
      )}
    </div>
  );
}

function PagBtn({ onClick, disabled, label, title }: { onClick: () => void; disabled: boolean; label: string; title: string }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className="px-2.5 py-1.5 text-xs border rounded bg-white text-gray-700 border-gray-300 disabled:opacity-30 hover:bg-blue-50 transition-colors"
    >
      {label}
    </button>
  );
}
