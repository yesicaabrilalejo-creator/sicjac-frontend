import { apiClient } from './apiClient'
import { tokenStorage } from './axiosConfig'

export const authService = {
  login(credentials) {
    return apiClient.post('/auth/login', credentials)
  },
  saveToken(token, remember = false) {
    tokenStorage.setToken(token, remember)
  },
  logout() {
    tokenStorage.removeToken()
    return Promise.resolve({ success: true })
  },
}
