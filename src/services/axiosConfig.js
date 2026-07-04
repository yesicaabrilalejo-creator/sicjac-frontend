import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
const TOKEN_KEY = 'sicjac_token'
const REMEMBER_KEY = 'sicjac_remember'

const getStoredToken = () => localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY)

export const axiosConfig = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

axiosConfig.interceptors.request.use(
  (config) => {
    const token = getStoredToken()

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error),
)

axiosConfig.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY)
      sessionStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(REMEMBER_KEY)
    }

    return Promise.reject(error)
  },
)

export const tokenStorage = {
  key: TOKEN_KEY,
  getToken() {
    return getStoredToken()
  },
  setToken(token, remember = false) {
    const storage = remember ? localStorage : sessionStorage
    const oppositeStorage = remember ? sessionStorage : localStorage

    oppositeStorage.removeItem(TOKEN_KEY)
    storage.setItem(TOKEN_KEY, token)
    localStorage.setItem(REMEMBER_KEY, JSON.stringify(Boolean(remember)))
  },
  removeToken() {
    localStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(REMEMBER_KEY)
  },
  shouldRemember() {
    return JSON.parse(localStorage.getItem(REMEMBER_KEY) || 'false')
  },
}

export default axiosConfig
