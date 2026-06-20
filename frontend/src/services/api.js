const API_URL = import.meta.env.VITE_API_URL || ''

export async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token')

  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`)
  }

  return data
}

export function register(name, email, password) {
  return request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  })
}

export function login(email, password) {
  return request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function getProfile() {
  return request('/api/auth/profile')
}

export function subscribe(email, plan = 'free') {
  return request('/api/subscriptions', {
    method: 'POST',
    body: JSON.stringify({ email, plan }),
  })
}

export function submitContact(name, email, message, subject = '') {
  return request('/api/contacts', {
    method: 'POST',
    body: JSON.stringify({ name, email, message, subject }),
  })
}
