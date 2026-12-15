const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'


async function apiRequest(endpoint, options = {}) {
  const token =
    localStorage.getItem('elvexa_token') ||
    sessionStorage.getItem('elvexa_token')

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const message =
      typeof data.detail === 'string'
        ? data.detail
        : 'Something went wrong. Please try again.'

    throw new Error(message)
  }

  return data
}


export const api = {
  get(endpoint) {
    return apiRequest(endpoint, {
      method: 'GET',
    })
  },

  post(endpoint, body) {
    return apiRequest(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    })
  },

  put(endpoint, body) {
    return apiRequest(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    })
  },

  delete(endpoint) {
    return apiRequest(endpoint, {
      method: 'DELETE',
    })
  },
}


export default api