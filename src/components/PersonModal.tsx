'use client';
import { Persona, calcularEdad, formatFecha } from '@/lib/api';

interface Props {
  persona: Persona | null;
  onClose: () => void;
}

function Campo({ label, value, grande }: { label: string; value: any; grande?: boolean }) {
  return (
    <div className={`${grande ? 'col-span-2' : ''} py-2`}>
      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">{label}</div>
      <div className="text-sm text-gray-800 font-medium">{value || <span className="text-gray-300 font-normal">No registrado</span>}</div>
    </div>
  );
}

function Seccion({ titulo, color }: { titulo: string; color: string }) {
  return (
    <div className={`col-span-2 flex items-center gap-2 mt-3 mb-1 pb-1 border-b-2 ${color}`}>
      <span className="text-xs font-bold uppercase tracking-widest text-gray-600">{titulo}</span>
    </div>
  );
}

export default function PersonModal({ persona, onClose }: Props) {
  if (!persona) return null;

  const edad = calcularEdad(persona.fecha_nac);
  const esHombre = String(persona.sexo) === '1';
  const esMujer = String(persona.sexo) === '2';
  const sexoLabel = esHombre ? 'Masculino' : esMujer ? 'Femenino' : persona.sexo || '—';

  return (
    <div
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >

        {/* ── CABECERA ── */}
        <div className="bg-[#1a3a5c] text-white px-6 py-5 flex-shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Avatar con inicial */}
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold shadow-inner flex-shrink-0 ${
                esHombre ? 'bg-blue-400' : esMujer ? 'bg-pink-400' : 'bg-gray-400'
              }`}>
                {(persona.nombres || '?')[0]}
              </div>
              <div>
                <div className="text-[10px] text-blue-200 uppercase tracking-widest mb-0.5">Datos del Ciudadano</div>
                <div className="text-xl font-bold leading-tight">
                  {persona.ap_pat} {persona.ap_mat}
                </div>
                <div className="text-base text-blue-100">{persona.nombres}</div>
                <div className="flex gap-3 mt-1.5 text-xs text-blue-200">
                  <span className="font-mono bg-white/10 px-2 py-0.5 rounded">DNI: {persona.dni}</span>
                  {edad > 0 && <span>{edad} años</span>}
                  <span>{sexoLabel}</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-blue-200 hover:text-white text-3xl leading-none font-bold flex-shrink-0 mt-1"
              title="Cerrar"
            >
              ×
            </button>
          </div>
        </div>

        {/* ── CUERPO ── */}
        <div className="overflow-y-auto flex-1 px-6 py-2">
          <div className="grid grid-cols-2 gap-x-6 divide-y divide-gray-100">

            <Seccion titulo="📋 Identificación Personal" color="border-[#1a3a5c]" />
            <Campo label="DNI" value={persona.dni} />
            <Campo label="Nombres" value={persona.nombres} />
            <Campo label="Apellido Paterno" value={persona.ap_pat} />
            <Campo label="Apellido Materno" value={persona.ap_mat} />
            <Campo label="Fecha de Nacimiento" value={formatFecha(persona.fecha_nac)} />
            <Campo label="Edad" value={edad > 0 ? `${edad} años` : undefined} />
            <Campo label="Sexo" value={sexoLabel} />
            <Campo label="Estado Civil" value={persona.est_civil} />

            <Seccion titulo="📍 Ubicación y Dirección" color="border-[#c0392b]" />
            <Campo label="Dirección" value={persona.direccion} grande />
            <Campo label="Distrito" value={persona.dist} />
            <Campo label="Provincia" value={persona.prov} />
            <Campo label="Departamento" value={persona.dept} />
            <Campo label="Ubigeo Dirección" value={persona.ubigeo_dir} />
            <Campo label="Ubigeo Nacimiento" value={persona.ubigeo_nac} />

            <Seccion titulo="👨‍👩‍👦 Datos Familiares" color="border-green-500" />
            <Campo label="Nombre del Padre" value={persona.padre} grande />
            <Campo label="Nombre de la Madre" value={persona.madre} grande />

          </div>
        </div>

        {/* ── PIE ── */}
        <div className="bg-gray-50 px-6 py-3 flex justify-between items-center border-t border-gray-200 flex-shrink-0">
          <span className="text-xs text-gray-400 italic">
            Haz clic fuera del recuadro o en Cerrar para volver
          </span>
          <button onClick={onClose} className="btn-primary text-sm py-2">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
