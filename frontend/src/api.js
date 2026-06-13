const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080'

function getAuthHeader() {
  const cred = localStorage.getItem('authCred')
  if (!cred) return {}
  return { Authorization: `Basic ${cred}` }
}

export function getSessionUser() {
  return localStorage.getItem('authUser') || ''
}

export function getSessionRoles() {
  try {
    return JSON.parse(localStorage.getItem('authRoles') || '[]')
  } catch {
    return []
  }
}

export function isAdmin() {
  return getSessionRoles().includes('ROLE_ADMIN')
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem('authCred'))
}

export async function fetchCurrentUser() {
  const res = await fetch(BASE + '/api/auth/me', { headers: getAuthHeader() })
  if (!res.ok) throw new Error('Session expired')
  return res.json()
}

export async function getProducts() {
  const res = await fetch(BASE + '/api/products', { headers: getAuthHeader() })
  if (!res.ok) {
    if (res.status === 401) throw new Error('Sign in to browse the catalog')
    throw new Error('Failed to fetch products')
  }
  return res.json()
}

export async function getOffers() {
  const res = await fetch(BASE + '/api/offers', { headers: getAuthHeader() })
  if (!res.ok) return []
  return res.json()
}

export async function getInventory() {
  const res = await fetch(BASE + '/api/inventory', { headers: getAuthHeader() })
  if (!res.ok) return []
  return res.json()
}

export async function getOrders() {
  const res = await fetch(BASE + '/api/orders', { headers: getAuthHeader() })
  if (!res.ok) return []
  return res.json()
}

export async function getPayments() {
  const res = await fetch(BASE + '/api/payments', { headers: getAuthHeader() })
  if (!res.ok) return []
  return res.json()
}

export async function getNotifications() {
  const res = await fetch(BASE + '/api/notifications', { headers: getAuthHeader() })
  if (!res.ok) return []
  return res.json()
}

export async function addCart(item) {
  const res = await fetch(BASE + '/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
    body: JSON.stringify(item),
  })
  if (!res.ok) {
    if (res.status === 401) throw new Error('Sign in to add items to your cart')
    throw new Error('Failed to add to cart')
  }
  return res.json()
}

export async function listCart() {
  const res = await fetch(BASE + '/api/cart', { headers: getAuthHeader() })
  if (!res.ok) {
    if (res.status === 401) throw new Error('Sign in to view your cart')
    throw new Error('Failed to fetch cart')
  }
  return res.json()
}

export async function removeCartItem(id) {
  const res = await fetch(BASE + `/api/cart/${id}`, {
    method: 'DELETE',
    headers: getAuthHeader(),
  })
  if (!res.ok) throw new Error('Failed to remove item')
}

export async function clearCart() {
  const res = await fetch(BASE + '/api/cart', {
    method: 'DELETE',
    headers: getAuthHeader(),
  })
  if (!res.ok) throw new Error('Failed to clear cart')
}

export async function placeOrder(order) {
  const res = await fetch(BASE + '/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
    body: JSON.stringify(order),
  })
  if (!res.ok) throw new Error('Failed to place order')
  return res.json()
}

export function saveCredentials(username, password) {
  const token = btoa(`${username}:${password}`)
  localStorage.setItem('authCred', token)
  localStorage.setItem('authUser', username)
}

export function saveSessionProfile(profile) {
  localStorage.setItem('authUser', profile?.username || '')
  localStorage.setItem('authRoles', JSON.stringify(profile?.roles || []))
}

export function clearCredentials() {
  localStorage.removeItem('authCred')
  localStorage.removeItem('authUser')
  localStorage.removeItem('authRoles')
}

export default {
  getProducts,
  getOffers,
  getInventory,
  getOrders,
  getPayments,
  getNotifications,
  addCart,
  listCart,
  removeCartItem,
  clearCart,
  placeOrder,
  fetchCurrentUser,
  getSessionUser,
  getSessionRoles,
  isAdmin,
  isAuthenticated,
  saveCredentials,
  saveSessionProfile,
  clearCredentials,
}
