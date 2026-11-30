import { api } from '../../services/api'
export type ShopInput = {name:string;city:string;district:string;address:string;phone:string;description:string}
export type Shop = ShopInput & {id:number}
export type ServiceInput = {name:string;description:string;price:number;durationMinutes:number}
export type EmployeeInput = {name:string;phone:string;specialization:string;description:string}
export type Service = ServiceInput & {id:number;active:boolean}
export type Employee = EmployeeInput & {id:number;active:boolean}
export const ownerApi = {
 shops: async(signal?:AbortSignal)=>(await api.get<Shop[]>('/owner/shops',{signal})).data,
 services: async(id:number,signal?:AbortSignal)=>(await api.get<Service[]>(`/owner/shops/${id}/services`,{signal})).data,
 employees: async(id:number,signal?:AbortSignal)=>(await api.get<Employee[]>(`/owner/shops/${id}/employees`,{signal})).data,
 updateShop: (id:number,data:ShopInput)=>api.put(`/owner/shops/${id}`,data),
 saveService: (shop:number,id:number|undefined,data:ServiceInput)=>id===undefined?api.post(`/owner/shops/${shop}/services`,data):api.put(`/owner/services/${id}`,data),
 saveEmployee: (shop:number,id:number|undefined,data:EmployeeInput)=>id===undefined?api.post(`/owner/shops/${shop}/employees`,data):api.put(`/owner/employees/${id}`,data),
 toggle: (kind:'services'|'employees',id:number,active:boolean)=>api.patch(`/owner/${kind}/${id}/${active?'activate':'deactivate'}`),
 account: async(id:number,signal?:AbortSignal)=>(await api.get<Record<string,unknown>>(`/owner/employees/${id}/account`,{signal})).data,
 createAccount:(id:number,email:string,temporaryPassword:string)=>api.post(`/owner/employees/${id}/account`,{email,temporaryPassword}),
 resetPassword:(id:number,temporaryPassword:string)=>api.patch(`/owner/employees/${id}/account/reset-password`,{temporaryPassword}),
 toggleAccount:(id:number,active:boolean)=>api.patch(`/owner/employees/${id}/account/${active?'activate':'deactivate'}`),
}
