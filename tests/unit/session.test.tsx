import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { useAuthStore } from '../../src/stores/authStore'
import { RequireRole } from '../../src/routes/RequireRole'
import { publicApi, refreshSession } from '../../src/services/api'
import type { LoginResponse, Role } from '../../src/features/auth/types'
const session=(role:Role='CUSTOMER',passwordChangeRequired=false):LoginResponse=>({id:1,name:'Test',email:'test@example.com',role,token:'access',refreshToken:'refresh',tokenType:'Bearer',expiresIn:900000,refreshExpiresIn:2592000000,passwordChangeRequired,message:''})
afterEach(()=>{cleanup();vi.restoreAllMocks();useAuthStore.getState().clear()})
describe('Oturum',()=>{
 it('giriş ve çıkış neslini artırır',()=>{const g=useAuthStore.getState().generation;useAuthStore.getState().start(session());expect(useAuthStore.getState().user?.role).toBe('CUSTOMER');expect(useAuthStore.getState().generation).toBe(g+1);useAuthStore.getState().clear();expect(useAuthStore.getState().tokens).toBeNull();expect(useAuthStore.getState().generation).toBe(g+2)})
 it('eşzamanlı refresh çağrılarını birleştirir',async()=>{useAuthStore.getState().start(session());const data={...session(),token:'new'};const spy=vi.spyOn(publicApi,'post').mockResolvedValue({data});await Promise.all([refreshSession(),refreshSession()]);expect(spy).toHaveBeenCalledTimes(1);expect(useAuthStore.getState().tokens?.token).toBe('new')})
 it('refresh hatasında oturumu temizler',async()=>{useAuthStore.getState().start(session());vi.spyOn(publicApi,'post').mockRejectedValue(new Error('expired'));await expect(refreshSession()).rejects.toThrow('expired');expect(useAuthStore.getState().user).toBeNull()})
 it('geç gelen refresh eski oturumu geri getirmez',async()=>{useAuthStore.getState().start(session());let resolve!:(value:{data:LoginResponse})=>void;vi.spyOn(publicApi,'post').mockImplementation(()=>new Promise(r=>{resolve=r}));const pending=refreshSession();useAuthStore.getState().clear();resolve({data:session()});await expect(pending).rejects.toThrow();expect(useAuthStore.getState().user).toBeNull()})
})
function guard(role:Role,passwordPage=false){render(<MemoryRouter initialEntries={['/protected']}><Routes><Route element={<RequireRole role={role} passwordPage={passwordPage}/>}><Route path='/protected' element={<p>Panel</p>}/></Route><Route path='/giris' element={<p>Giriş</p>}/><Route path='/yetkisiz' element={<p>Yetkisiz</p>}/><Route path='/sifre-degistir' element={<p>Şifre değiştir</p>}/></Routes></MemoryRouter>)}
describe('Yetki',()=>{
 it('misafiri girişe yollar',async()=>{guard('ADMIN');expect(await screen.findByText('Giriş')).toBeTruthy()})
 it('yanlış rolü engeller',async()=>{useAuthStore.getState().start(session());guard('ADMIN');expect(await screen.findByText('Yetkisiz')).toBeTruthy()})
 it.each(['CUSTOMER','ADMIN','EMPLOYEE','BARBER_OWNER'] as const)('%s rolüne izin verir',async(role)=>{useAuthStore.getState().start(session(role));guard(role);expect(await screen.findByText('Panel')).toBeTruthy()})
 it('zorunlu şifre değişimine yönlendirir',async()=>{useAuthStore.getState().start(session('EMPLOYEE',true));guard('EMPLOYEE');expect(await screen.findByText('Şifre değiştir')).toBeTruthy()})
 it('şifre değiştirme ekranına izin verir',async()=>{useAuthStore.getState().start(session('EMPLOYEE',true));guard('EMPLOYEE',true);expect(await screen.findByText('Panel')).toBeTruthy()})
})
