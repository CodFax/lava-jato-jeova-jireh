// Cliente HTTP único do front. A API fica no mesmo domínio (/api), então não há
// URL nem chave nenhuma aqui. O cookie de sessão do painel vai automaticamente.
export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export async function apiRequest(path, { method = 'GET', body } = {}) {
  const res = await fetch(`/api${path}`, {
    method,
    credentials: 'same-origin',
    headers: body === undefined ? undefined : { 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  let data = null
  try {
    data = await res.json()
  } catch {
    // resposta sem corpo
  }
  if (!res.ok) throw new ApiError(res.status, data?.error || 'Algo deu errado. Tente novamente.')
  return data
}
