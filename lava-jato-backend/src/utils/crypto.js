// Helpers de criptografia com Web Crypto (funciona igual no Node e no Cloudflare).
const encoder = new TextEncoder()

export function base64UrlEncode(input) {
  const bytes = typeof input === 'string' ? encoder.encode(input) : new Uint8Array(input)
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function base64UrlDecodeToString(value) {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/')
  return new TextDecoder().decode(Uint8Array.from(atob(base64), (c) => c.charCodeAt(0)))
}

export function randomToken(bytes = 32) {
  return base64UrlEncode(crypto.getRandomValues(new Uint8Array(bytes)))
}

export async function sha256Base64Url(text) {
  return base64UrlEncode(await crypto.subtle.digest('SHA-256', encoder.encode(text)))
}

export async function hmacSha256(secret, data) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return base64UrlEncode(await crypto.subtle.sign('HMAC', key, encoder.encode(data)))
}

// Comparação em tempo constante: compara HMACs (mesmo tamanho) dos dois valores.
export async function timingSafeEqual(secret, a, b) {
  const [x, y] = await Promise.all([hmacSha256(secret, a), hmacSha256(secret, b)])
  let diff = 0
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i)
  return diff === 0
}

export function newId() {
  return crypto.randomUUID().replace(/-/g, '')
}
