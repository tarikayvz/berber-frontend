import { api, publicApi } from '../../services/api'
export interface Shop { id: number; name: string; city: string; district: string; address: string; phone: string; description: string | null }
export interface Appointment { id: number; customerId: number; customerName: string; shopId: number; shopName: string; employeeId: number; employeeName: string; serviceId: number; serviceName: string; totalPrice: number; durationMinutes: number; startDateTime: string; endDateTime: string; status: string; customerNote: string | null; cancellationReason: string | null; createdAt: string; updatedAt: string }
export async function getShops(signal?: AbortSignal) { return (await publicApi.get<Shop[]>('/barbershops', { signal })).data }
export async function getAppointments(signal?: AbortSignal) { return (await api.get<Appointment[]>('/customer/appointments', { signal })).data }
export async function getUnreadCount(signal?: AbortSignal) { const { data } = await api.get<unknown>('/notifications/unread-count', { signal }); if (typeof data === 'object' && data !== null && 'unreadCount' in data && typeof data.unreadCount === 'number') return data.unreadCount; throw new Error('Bildirim yanıtı doğrulanamadı') }

export interface CatalogService { id:number; name:string; description:string|null; price:number; durationMinutes:number }
export interface CatalogEmployee { id:number; name:string; specialization:string|null; description:string|null }
export interface Slot { startDateTime:string; endDateTime:string }
export interface Availability { shopId:number; employeeId:number; employeeName:string; serviceId:number; serviceName:string; price:number; durationMinutes:number; date:string; availableSlots:Slot[] }
export async function getServices(shopId:number,signal?:AbortSignal){return (await api.get<CatalogService[]>(`/customer/shops/${shopId}/services`,{signal})).data}
export async function getEmployees(shopId:number,signal?:AbortSignal){return (await api.get<CatalogEmployee[]>(`/customer/shops/${shopId}/employees`,{signal})).data}
export async function getAvailability(employeeId:number,serviceId:number,date:string,signal?:AbortSignal){return (await api.get<Availability>('/customer/availability',{params:{employeeId,serviceId,date},signal})).data}
export async function createAppointment(body:{employeeId:number;serviceId:number;startDateTime:string;customerNote:string}){return (await api.post<Appointment>('/customer/appointments',body)).data}
export async function cancelAppointment(id:number,reason:string){return (await api.patch<Appointment>(`/customer/appointments/${id}/cancel`,{reason})).data}
