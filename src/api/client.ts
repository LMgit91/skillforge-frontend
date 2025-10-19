import axios from 'axios'
import { getToken, setToken, clearToken } from '../api/auth'
//import.meta.env.VITE_API_BASE ||

const API_BASE =  'http://localhost:4242/api'

const api = axios.create({ baseURL: API_BASE, withCredentials: true })

// attach token if present
api.interceptors.request.use((config) => {
  const token = getToken()
  if (token && config.headers) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      clearToken()
      // optionally redirect
    }
    return Promise.reject(err)
  }
)

export default api