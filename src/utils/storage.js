export const storage = {
  get(key, fallback = null) {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  },
  set(key, value) {
    window.localStorage.setItem(key, JSON.stringify(value))
  },
  remove(key) {
    window.localStorage.removeItem(key)
  },
}
