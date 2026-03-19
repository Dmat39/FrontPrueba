import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

const api = axios.create({ baseURL: API_URL });

export interface Persona {
  id: number;
  dni: string;
  dni_int: number;
  ap_pat: string;
  ap_mat: string;
  nombres: string;
  fecha_nac: string;
  ubigeo_nac: string;
  ubigeo_dir: string;
  cadena: string;
  direccion: string;
  sexo: string;
  est_civil: string;
  est_civil_int: number;
  madre: string;
  padre: string;
  dept: string;
  prov: string;
  dist: string;
  busquedarapida: string;
}

export interface BuscarParams {
  dni?: string;
  nombres?: string;
  ap_pat?: string;
  ap_mat?: string;
  dist?: string;
  prov?: string;
  dept?: string;
  sexo?: string;
  est_civil?: string;
  edad_min?: number;
  edad_max?: number;
  page?: number;
  limit?: number;
}

export interface BuscarResponse {
  data: Persona[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Estadisticas {
  totalRegistros: number;
  totalHombres: number;
  totalMujeres: number;
  promedioEdad: number;
  porDepartamento: { departamento: string; total: string }[];
}

export const busquedaGlobal = async (q: string) => {
  const { data } = await api.get('/reniec/busqueda-global', { params: { q } });
  return data as { data: Persona[]; total: number };
};

export const buscar = async (params: BuscarParams): Promise<BuscarResponse> => {
  const { data } = await api.get('/reniec/buscar', { params });
  return data;
};

export const getEstadisticas = async (): Promise<Estadisticas> => {
  const { data } = await api.get('/reniec/estadisticas');
  return data;
};

export const getExportUrl = (params: BuscarParams): string => {
  const qs = new URLSearchParams(
    Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== '')
      .map(([k, v]) => [k, String(v)]),
  ).toString();
  return `${API_URL}/reniec/exportar${qs ? '?' + qs : ''}`;
};

export const calcularEdad = (fechaNac: string): number => {
  if (!fechaNac || fechaNac.length < 8) return 0;
  const año = parseInt(fechaNac.substring(0, 4));
  const mes = parseInt(fechaNac.substring(4, 6)) - 1;
  const dia = parseInt(fechaNac.substring(6, 8));
  const hoy = new Date();
  const nac = new Date(año, mes, dia);
  let edad = hoy.getFullYear() - nac.getFullYear();
  const m = hoy.getMonth() - nac.getMonth();
  if (m < 0 || (m === 0 && hoy.getDate() < nac.getDate())) edad--;
  return edad;
};

export const formatFecha = (fechaNac: string): string => {
  if (!fechaNac || fechaNac.length < 8) return fechaNac || '';
  return `${fechaNac.substring(6, 8)}/${fechaNac.substring(4, 6)}/${fechaNac.substring(0, 4)}`;
};

export default api;
