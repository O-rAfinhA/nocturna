// Cache em memória por instância da Function: evita repetir consultas ao banco a cada acesso (o plano gratuito
// do Neon limita transferência e horas de processamento). Consultas simultâneas com a mesma chave compartilham
// a mesma promessa. Se o banco falhar, devolve a última versão obtida (mesmo vencida) em vez de derrubar a página.
const entries = new Map();
const MAX_ENTRIES = 500;

export async function memo(key, ttlMs, load, now = Date.now()) {
  const entry = entries.get(key);
  if (entry?.value !== undefined && entry.expires > now) return entry.value;
  if (entry?.pending) return entry.pending;
  const pending = load().then(value => {
    if (entries.size >= MAX_ENTRIES && !entries.has(key)) entries.delete(entries.keys().next().value);
    entries.set(key, { value, expires: Date.now() + ttlMs });
    return value;
  }, error => {
    const stale = entries.get(key);
    if (stale?.value !== undefined) {
      console.error(`Banco indisponível; usando a última versão de ${key}:`, error.message);
      entries.set(key, { value: stale.value, expires: Date.now() + Math.min(ttlMs, 60_000) });
      return stale.value;
    }
    entries.delete(key);
    throw error;
  });
  entries.set(key, { ...entry, pending });
  return pending;
}

// Chamado depois de gravações do painel (vale para a instância que gravou; as demais vencem pelo prazo).
export function forget(prefix = '') {
  for (const key of [...entries.keys()]) if (key.startsWith(prefix)) entries.delete(key);
}
