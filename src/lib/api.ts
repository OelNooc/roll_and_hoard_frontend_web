const BASE_URL = import.meta.env.VITE_API_URL

export async function api<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  if (!BASE_URL) throw new Error('Falta VITE_API_URL')
  const headers = new Headers(init.headers)
  if (init.body) headers.set('Content-Type', 'application/json')
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const res = await fetch(`${BASE_URL}${path}`, { ...init, headers })
  if (!res.ok) throw new Error(`Error ${res.status} en ${path}`)
  return (res.status === 204 ? undefined : await res.json()) as T
}
