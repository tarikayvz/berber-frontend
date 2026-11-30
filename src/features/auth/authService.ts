import { api, publicApi, clearSession, refreshSession } from '../../services/api'
import { useAuthStore } from '../../stores/authStore'
import type { LoginRequest, LoginResponse, RegisterRequest, User } from './types'
import { queryClient } from '../../app/queryClient'
export async function login(request: LoginRequest) {
  const generation = useAuthStore.getState().generation
  const { data } = await publicApi.post<LoginResponse>('/auth/login', request)
  if (useAuthStore.getState().generation !== generation) throw new Error('Oturum değişti')
  queryClient.clear()
  useAuthStore.getState().start(data)
  return data
}
export async function register(request: RegisterRequest) { return (await publicApi.post<User>('/auth/register', request)).data }
export async function logout() {
  const state = useAuthStore.getState()
  try { if (state.tokens) await publicApi.post('/auth/logout', { refreshToken: state.tokens.refreshToken }) }
  finally { if (useAuthStore.getState().generation === state.generation) clearSession() }
}
export async function logoutAll() {
  const generation = useAuthStore.getState().generation
  try { await api.post('/auth/logout-all') }
  finally { if (useAuthStore.getState().generation === generation) clearSession() }
}
export { refreshSession }
