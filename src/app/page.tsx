'use client';
import { useState, useCallback } from 'react';
import Sidebar from '@/components/Sidebar';
import ResultsTable from '@/components/ResultsTable';
import PersonModal from '@/components/PersonModal';
import { busquedaGlobal, buscar, getExportUrl, Persona, BuscarParams } from '@/lib/api';
import { saveAs } from 'file-saver';

const FILTROS_VACIOS: BuscarParams = {
  dni: '', nombres: '', ap_pat: '', ap_mat: '',
  dist: '', prov: '', dept: '',
  sexo: '', est_civil: '',
  edad_min: undefined, edad_max: undefined,
  page: 1, limit: 50,
};

export default function DashboardPage() {
  const [filtros, setFiltros] = useState<BuscarParams>(FILTROS_VACIOS);
  const [globalQ, setGlobalQ] = useState('');
  const [data, setData] = useState<Persona[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [seleccionada, setSeleccionada] = useState<Persona | null>(null);
  const [buscado, setBuscado] = useState(false);
  const [filtrosActivos, setFiltrosActivos] = useState<BuscarParams>(FILTROS_VACIOS);
  const [error, setError] = useState('');
  const [sidebarVisible, setSidebarVisible] = useState(true);

  const ejecutarBusqueda = useCallback(async (params: BuscarParams) => {
    setLoading(true);
    setError('');
    try {
      const res = await buscar(params);
      setData(res.data);
      setTotal(res.total);
      setTotalPages(res.totalPages);
      setBuscado(true);
    } catch {
      setError('No se pudo conectar con el servidor. Verifique que el backend esté corriendo en puerto 3000.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleBuscar = () => {
    const params = { ...filtros, page: 1 };
    setFiltrosActivos(params);
    ejecutarBusqueda(params);
  };

  const handleGlobalSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!globalQ.trim() || globalQ.trim().length < 2) return;
    setLoading(true);
    setError('');
    try {
      const res = await busquedaGlobal(globalQ.trim());
      setData(res.data);
      setTotal(res.total);
      setTotalPages(1);
      setBuscado(true);
    } catch {
      setError('No se pudo conectar con el servidor. Verifique que el backend esté corriendo en puerto 3000.');
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage: number) => {
    const params = { ...filtrosActivos, page: newPage };
    setFiltrosActivos(params);
    ejecutarBusqueda(params);
  };

  const handleLimpiar = () => {
    setFiltros(FILTROS_VACIOS);
    setGlobalQ('');
    setData([]);
    setTotal(0);
    setTotalPages(0);
    setBuscado(false);
    setError('');
  };

  const handleExportar = () => {
    const url = getExportUrl(filtrosActivos);
    saveAs(url, `padron_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  const filtrosActivosCount = [
    filtros.dni, filtros.nombres, filtros.ap_pat, filtros.ap_mat,
    filtros.dept, filtros.prov, filtros.dist,
    filtros.sexo, filtros.est_civil, filtros.edad_min, filtros.edad_max,
  ].filter((v) => v !== '' && v !== undefined && v !== null).length;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">

      {/* ── BARRA DE BÚSQUEDA GLOBAL ── */}
      <div className="bg-gradient-to-r from-[#0f2440] via-[#1a3a5c] to-[#0f2440] px-6 py-5 border-b-2 border-[#c0392b] shadow-lg">
        <div className="max-w-4xl mx-auto">
          <p className="text-yellow-300 text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-yellow-300 animate-pulse" />
            Búsqueda rápida — busca por nombre, apellido o DNI
          </p>
          <form onSubmit={handleGlobalSearch} className="flex gap-2">
            <input
              type="text"
              value={globalQ}
              onChange={(e) => setGlobalQ(e.target.value)}
              placeholder="Ej: GARCIA LOPEZ    /    JUAN CARLOS    /    12345678"
              className="flex-1 px-5 py-3 rounded-lg text-sm shadow-inner focus:outline-none focus:ring-2 focus:ring-yellow-400 border-0 bg-white/95"
            />
            <button
              type="submit"
              disabled={loading || globalQ.trim().length < 2}
              className="bg-[#c0392b] hover:bg-[#a93226] active:scale-95 disabled:opacity-40 text-white px-8 py-3 rounded-lg font-bold text-sm transition-all shadow-md whitespace-nowrap"
            >
              BUSCAR
            </button>
          </form>
        </div>
      </div>

      {/* ── ERROR ── */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 px-6 py-3 text-sm text-red-700 flex items-center gap-2 shadow-sm">
          <span className="text-lg">⚠️</span> {error}
        </div>
      )}

      {/* ── BARRA DE CONTROLES ── */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center gap-3 shadow-sm flex-shrink-0">
        {/* Botón toggle sidebar */}
        <button
          onClick={() => setSidebarVisible(!sidebarVisible)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
            sidebarVisible
              ? 'bg-[#1a3a5c] text-white border-[#1a3a5c]'
              : 'bg-white text-[#1a3a5c] border-[#1a3a5c] hover:bg-blue-50'
          }`}
          title={sidebarVisible ? 'Ocultar filtros' : 'Mostrar filtros'}
        >
          <svg className={`w-4 h-4 transition-transform ${sidebarVisible ? '' : 'rotate-180'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h10M4 18h7" />
          </svg>
          {sidebarVisible ? 'Ocultar filtros' : 'Mostrar filtros'}
          {!sidebarVisible && filtrosActivosCount > 0 && (
            <span className="bg-[#c0392b] text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
              {filtrosActivosCount}
            </span>
          )}
        </button>

        {/* Separador */}
        <div className="h-5 w-px bg-gray-200" />

        {/* Info rápida */}
        {buscado && !loading && (
          <span className="text-xs text-gray-500">
            <span className="font-bold text-[#1a3a5c]">{total.toLocaleString('es-PE')}</span> resultados encontrados
          </span>
        )}

        {filtrosActivosCount > 0 && (
          <>
            <div className="h-5 w-px bg-gray-200" />
            <span className="text-xs text-[#c0392b] font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#c0392b] inline-block" />
              {filtrosActivosCount} filtro{filtrosActivosCount > 1 ? 's' : ''} activo{filtrosActivosCount > 1 ? 's' : ''}
            </span>
            <button
              onClick={handleLimpiar}
              className="text-xs text-gray-400 hover:text-[#c0392b] underline transition-colors"
            >
              Limpiar todo
            </button>
          </>
        )}
      </div>

      {/* ── CUERPO PRINCIPAL ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* SIDEBAR con animación */}
        <div className={`transition-all duration-300 ease-in-out overflow-hidden flex-shrink-0 ${sidebarVisible ? 'w-72' : 'w-0'}`}>
          <Sidebar
            filtros={filtros}
            onChange={setFiltros}
            onBuscar={handleBuscar}
            onLimpiar={handleLimpiar}
            loading={loading}
          />
        </div>

        {/* ÁREA DE RESULTADOS */}
        <div className="flex-1 flex flex-col overflow-hidden bg-gray-50 min-w-0">

          {/* Pantalla de bienvenida */}
          {!buscado && !loading && (
            <div className="flex flex-col items-center justify-center flex-1 px-8 py-12">
              <div className="max-w-2xl w-full text-center">
                <div className="text-6xl mb-4 select-none">🏛️</div>
                <h2 className="text-2xl font-black text-[#1a3a5c] mb-2 uppercase tracking-wide">
                  Sistema de Consulta
                </h2>
                <p className="text-gray-400 mb-10 text-sm">
                  Padrón Electoral — Consulta de ciudadanos
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                  <div className="bg-white rounded-xl border-2 border-[#1a3a5c]/20 hover:border-[#1a3a5c] p-5 shadow-sm transition-colors group">
                    <div className="w-10 h-10 rounded-full bg-[#1a3a5c] text-white flex items-center justify-center font-black text-lg mb-3 group-hover:scale-110 transition-transform">
                      1
                    </div>
                    <div className="font-bold text-[#1a3a5c] mb-1">Búsqueda Rápida</div>
                    <p className="text-sm text-gray-500">
                      Usa la <strong>barra de arriba</strong>. Escribe un nombre, apellido o DNI y presiona <strong>BUSCAR</strong>.
                    </p>
                    <div className="mt-3 bg-blue-50 text-blue-600 text-xs px-3 py-1.5 rounded-lg">
                      Ejemplo: <strong>GARCIA</strong> o <strong>12345678</strong>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border-2 border-[#c0392b]/20 hover:border-[#c0392b] p-5 shadow-sm transition-colors group">
                    <div className="w-10 h-10 rounded-full bg-[#c0392b] text-white flex items-center justify-center font-black text-lg mb-3 group-hover:scale-110 transition-transform">
                      2
                    </div>
                    <div className="font-bold text-[#c0392b] mb-1">Filtros Avanzados</div>
                    <p className="text-sm text-gray-500">
                      Usa el <strong>panel izquierdo</strong> para filtrar por distrito, edad, sexo, estado civil y más.
                    </p>
                    <div className="mt-3 bg-red-50 text-red-600 text-xs px-3 py-1.5 rounded-lg">
                      Ejemplo: mujeres de <strong>LIMA</strong>, 25–40 años
                    </div>
                  </div>
                </div>

                <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-700 flex gap-3 items-start text-left">
                  <span className="text-xl flex-shrink-0 mt-0.5">💡</span>
                  <span>
                    Una vez aparezcan resultados, <strong>haz clic en cualquier fila</strong> de la tabla
                    para ver todos los datos completos de esa persona.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Tabla */}
          {(buscado || loading) && (
            <ResultsTable
              data={data}
              total={total}
              page={filtrosActivos.page || 1}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              onSelect={setSeleccionada}
              onExportar={handleExportar}
              loading={loading}
            />
          )}
        </div>
      </div>

      <PersonModal persona={seleccionada} onClose={() => setSeleccionada(null)} />
    </div>
  );
}
