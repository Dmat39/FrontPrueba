'use client';

interface SidebarProps {
  filtros: any;
  onChange: (filtros: any) => void;
  onBuscar: () => void;
  onLimpiar: () => void;
  loading: boolean;
}

const ESTADOS_CIVILES = ['', 'SOLTERO', 'CASADO', 'VIUDO', 'DIVORCIADO', 'CONVIVIENTE'];

function Seccion({ icono, titulo }: { icono: string; titulo: string }) {
  return (
    <div className="flex items-center gap-2 pt-3 pb-1 border-b border-gray-100 mb-2">
      <span className="text-base">{icono}</span>
      <span className="text-[11px] font-black text-gray-500 uppercase tracking-widest">{titulo}</span>
    </div>
  );
}

export default function Sidebar({ filtros, onChange, onBuscar, onLimpiar, loading }: SidebarProps) {
  const set = (key: string, val: any) => onChange({ ...filtros, [key]: val });

  const filtrosActivosCount = [
    filtros.dni, filtros.nombres, filtros.ap_pat, filtros.ap_mat,
    filtros.dept, filtros.prov, filtros.dist,
    filtros.sexo, filtros.est_civil, filtros.edad_min, filtros.edad_max,
  ].filter((v) => v !== '' && v !== undefined && v !== null).length;

  return (
    <aside className="w-72 bg-white border-r border-gray-200 flex flex-col h-full shadow-md">

      {/* Cabecera */}
      <div className="bg-gradient-to-b from-[#1a3a5c] to-[#163354] text-white px-4 py-3 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-black uppercase tracking-wide">Filtros Avanzados</div>
            <div className="text-[10px] text-blue-200 mt-0.5">Combina varios campos a la vez</div>
          </div>
          {filtrosActivosCount > 0 && (
            <div className="bg-[#c0392b] text-white text-xs font-black px-2.5 py-1 rounded-full shadow">
              {filtrosActivosCount}
            </div>
          )}
        </div>
      </div>

      {/* Campos scrolleables */}
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1">

        {/* ── IDENTIFICACIÓN ── */}
        <Seccion icono="🪪" titulo="Identificación" />

        <Campo label="DNI exacto">
          <input className="input-field font-mono" type="text" maxLength={8}
            placeholder="12345678"
            value={filtros.dni || ''}
            onChange={(e) => set('dni', e.target.value.replace(/\D/g, ''))} />
        </Campo>

        <Campo label="Nombres">
          <input className="input-field" type="text" placeholder="Ej: JUAN CARLOS"
            value={filtros.nombres || ''}
            onChange={(e) => set('nombres', e.target.value.toUpperCase())} />
        </Campo>

        <Campo label="Apellido Paterno">
          <input className="input-field" type="text" placeholder="Ej: GARCIA"
            value={filtros.ap_pat || ''}
            onChange={(e) => set('ap_pat', e.target.value.toUpperCase())} />
        </Campo>

        <Campo label="Apellido Materno">
          <input className="input-field" type="text" placeholder="Ej: LOPEZ"
            value={filtros.ap_mat || ''}
            onChange={(e) => set('ap_mat', e.target.value.toUpperCase())} />
        </Campo>

        {/* ── UBICACIÓN ── */}
        <Seccion icono="📍" titulo="Ubicación" />

        <Campo label="Departamento">
          <input className="input-field" type="text" placeholder="Ej: LIMA, CUSCO"
            value={filtros.dept || ''}
            onChange={(e) => set('dept', e.target.value.toUpperCase())} />
        </Campo>

        <Campo label="Provincia">
          <input className="input-field" type="text" placeholder="Ej: LIMA, TRUJILLO"
            value={filtros.prov || ''}
            onChange={(e) => set('prov', e.target.value.toUpperCase())} />
        </Campo>

        <Campo label="Distrito">
          <input className="input-field" type="text"
            placeholder="Ej: SAN JUAN DE LURIGANCHO"
            value={filtros.dist || ''}
            onChange={(e) => set('dist', e.target.value.toUpperCase())} />
        </Campo>

        {/* ── DATOS PERSONALES ── */}
        <Seccion icono="👤" titulo="Datos Personales" />

        <Campo label="Sexo">
          <div className="flex gap-1.5">
            {[
              { v: '', l: 'Todos' },
              { v: '1', l: '♂ Masculino' },
              { v: '2', l: '♀ Femenino' },
            ].map(({ v, l }) => (
              <button key={v} onClick={() => set('sexo', v)}
                className={`flex-1 py-1.5 text-[11px] font-bold rounded-lg border transition-all ${
                  filtros.sexo === v
                    ? 'bg-[#1a3a5c] text-white border-[#1a3a5c] shadow-sm'
                    : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-[#1a3a5c] hover:text-[#1a3a5c]'
                }`}>
                {l}
              </button>
            ))}
          </div>
        </Campo>

        <Campo label="Estado Civil">
          <select className="input-field" value={filtros.est_civil || ''}
            onChange={(e) => set('est_civil', e.target.value)}>
            {ESTADOS_CIVILES.map((e) => (
              <option key={e} value={e}>{e || '— Todos —'}</option>
            ))}
          </select>
        </Campo>

        <Campo label={`Rango de Edad${(filtros.edad_min || filtros.edad_max) ? ` (${filtros.edad_min || 0}–${filtros.edad_max || '∞'} años)` : ''}`}>
          <div className="flex gap-2 items-center">
            <input className="input-field text-center" type="number" placeholder="Mín"
              min={0} max={120} value={filtros.edad_min || ''}
              onChange={(e) => set('edad_min', e.target.value ? parseInt(e.target.value) : '')} />
            <span className="text-gray-300 font-bold">—</span>
            <input className="input-field text-center" type="number" placeholder="Máx"
              min={0} max={120} value={filtros.edad_max || ''}
              onChange={(e) => set('edad_max', e.target.value ? parseInt(e.target.value) : '')} />
          </div>
        </Campo>

        {/* ── PAGINACIÓN ── */}
        <Seccion icono="📄" titulo="Resultados por página" />
        <div className="flex gap-1.5 pb-2">
          {[25, 50, 100].map((n) => (
            <button key={n} onClick={() => set('limit', n)}
              className={`flex-1 py-1.5 text-xs font-black rounded-lg border transition-all ${
                (filtros.limit || 50) === n
                  ? 'bg-[#1a3a5c] text-white border-[#1a3a5c] shadow-sm'
                  : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-[#1a3a5c] hover:text-[#1a3a5c]'
              }`}>
              {n}
            </button>
          ))}
        </div>

      </div>

      {/* Botones fijos */}
      <div className="px-4 py-3 border-t border-gray-100 bg-gray-50 space-y-2 flex-shrink-0">
        <button onClick={onBuscar} disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2 py-2.5 rounded-lg shadow-sm active:scale-95 transition-transform">
          {loading
            ? <><span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" /> Buscando...</>
            : <><span>🔍</span> Aplicar Filtros</>
          }
        </button>

        {filtrosActivosCount > 0 && (
          <button onClick={onLimpiar}
            className="w-full py-2 text-xs font-bold text-gray-500 hover:text-[#c0392b] border border-gray-200 rounded-lg hover:border-[#c0392b] bg-white transition-colors">
            ✕ Limpiar {filtrosActivosCount} filtro{filtrosActivosCount > 1 ? 's' : ''}
          </button>
        )}
      </div>
    </aside>
  );
}

function Campo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="pb-1">
      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</label>
      {children}
    </div>
  );
}
