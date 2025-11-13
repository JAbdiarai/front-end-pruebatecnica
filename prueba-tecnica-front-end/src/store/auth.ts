type User = { id?: string; email?: string; role?: string } | null

export const auth = {
  isLoggedIn(): boolean {
    return !!localStorage.getItem('accessToken')
  },
  login(accessToken: string) {
    localStorage.setItem('accessToken', accessToken)
  },
  logout() {
    localStorage.removeItem('accessToken')
  },
  getUser(): User {
    const raw = localStorage.getItem('user')
    return raw ? JSON.parse(raw) : null
  },
  setUser(u: User) {
    if (u) localStorage.setItem('user', JSON.stringify(u))
    else localStorage.removeItem('user')
  }
}
