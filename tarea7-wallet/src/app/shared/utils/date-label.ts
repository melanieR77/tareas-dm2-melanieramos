const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const pad = (n: number) => String(n).padStart(2, '0');

/** "Hoy 12:32", "Ayer 02:12", "Ago 24 13:53" */
export function movementDateLabel(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const now = new Date();
  const hhmm = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const day = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diff = Math.round((today - day) / 86400000);
  if (diff === 0) return `Hoy ${hhmm}`;
  if (diff === 1) return `Ayer ${hhmm}`;
  return `${MONTHS[d.getMonth()]} ${d.getDate()} ${hhmm}`;
}

/** "Se unió hace 2 semanas" */
export function joinedLabel(iso?: string): string {
  if (!iso) return '';
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days < 1) return 'Se unió hoy';
  if (days < 7) return `Se unió hace ${days} ${days === 1 ? 'día' : 'días'}`;
  if (days < 30) { const w = Math.floor(days / 7); return `Se unió hace ${w} ${w === 1 ? 'semana' : 'semanas'}`; }
  if (days < 365) { const m = Math.floor(days / 30); return `Se unió hace ${m} ${m === 1 ? 'mes' : 'meses'}`; }
  const y = Math.floor(days / 365);
  return `Se unió hace ${y} ${y === 1 ? 'año' : 'años'}`;
}
