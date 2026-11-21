export function validateReview(data) {
  if (!data || !Array.isArray(data.issues)) throw new Error('Respuesta de IA inválida');
  return {issues: data.issues.filter(x => x && typeof x.title === 'string' && typeof x.explanation === 'string').map(x => ({severity: String(x.severity || 'info'), title: x.title, explanation: x.explanation, suggestion: String(x.suggestion || '')}))};
}
export async function reviewCode(code) {
  if (!code.trim()) throw new Error('Ingresa código antes de analizar');
  const url = import.meta.env.VITE_REVIEW_API_URL;
  if (!url) {
    await new Promise(resolve => setTimeout(resolve, 450));
    return validateReview({issues: code.includes('.map(') && !code.includes('key=') ? [{severity:'warning',title:'Revisa la propiedad key',explanation:'Los elementos de una lista React deben tener una clave estable.',suggestion:'Utiliza key={item.id} cuando exista un identificador único.'}] : [{severity:'info',title:'Revisión simulada',explanation:'Modo de práctica sin modelo de IA conectado.',suggestion:'Configura VITE_REVIEW_API_URL para usar el endpoint del docente.'}]});
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(url, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code}),signal:controller.signal});
    if (!response.ok) {
      let detail = '';
      try {
        const body = await response.json();
        if (typeof body.error === 'string') detail = `: ${body.error}`;
      } catch {
        // The API may return a non-JSON error body.
      }
      throw new Error(`El servicio respondió HTTP ${response.status}${detail}`);
    }
    return validateReview(await response.json());
  } catch(e) {
    if(e.name==='AbortError') throw new Error('La solicitud excedió el tiempo de espera');
    throw e;
  } finally {clearTimeout(timer);}
}
