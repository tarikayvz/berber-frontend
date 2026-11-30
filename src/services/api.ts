import axios from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '../stores/authStore'
import type { Tokens } from '../features/auth/types'
import { queryClient } from '../app/queryClient'
const options = { baseURL: '/api', timeout: 15000 }
export const publicApi = axios.create(options)
export const api = axios.create(options)
interface RequestConfig extends InternalAxiosRequestConfig { retried?: boolean; generation?: number; sentToken?: string }
let pending: { generation: number; promise: Promise<Tokens> } | undefined
export function clearSession() { useAuthStore.getState().clear(); queryClient.clear() }
export function refreshSession(): Promise<Tokens> {
  const state = useAuthStore.getState()
  if (!state.tokens) return Promise.reject(new Error('Oturum bulunamadı'))
  const generation = state.generation
  if (pending?.generation === generation) return pending.promise
  const promise = publicApi.post<Tokens>('/auth/refresh', { refreshToken: state.tokens.refreshToken }).then(({ data }) => {
    if (useAuthStore.getState().generation !== generation) throw new Error('Oturum değişti')
    useAuthStore.getState().rotate(data)
    return data
  }).catch((error: unknown) => {
    if (useAuthStore.getState().generation === generation) clearSession()
    throw error
  }).finally(() => { if (pending?.promise === promise) pending = undefined })
  pending = { generation, promise }
  return promise
}
api.interceptors.request.use((config: RequestConfig) => {
  const state = useAuthStore.getState()
  if (config.generation !== undefined && config.generation !== state.generation) throw new Error('Oturum değişti')
  config.generation = state.generation
  config.sentToken = state.tokens?.token
  if (config.sentToken) config.headers.set('Authorization', `Bearer ${config.sentToken}`)
  return config
})
api.interceptors.response.use((response) => response, async (error: unknown) => {
  if (!axios.isAxiosError(error)) throw error
  const config = error.config as RequestConfig | undefined
  const state = useAuthStore.getState()
  if (error.response?.status !== 401 || !config || !state.tokens || config.generation !== state.generation) throw error
  if (config.retried) { clearSession(); throw error }
  config.retried = true
  if (config.sentToken === state.tokens.token) await refreshSession()
  if (useAuthStore.getState().generation !== config.generation) throw error
  return api.request(config)
})
