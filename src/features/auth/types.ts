export type Role = 'CUSTOMER' | 'BARBER_OWNER' | 'EMPLOYEE' | 'ADMIN'
export interface LoginRequest { email: string; password: string }
export interface RegisterRequest extends LoginRequest { name: string; phone?: string }
export interface User { id: number; name: string; email: string; role: Role }
export interface Tokens { token: string; refreshToken: string; tokenType: string; expiresIn: number; refreshExpiresIn: number; passwordChangeRequired: boolean; message: string }
export interface LoginResponse extends Tokens, User {}
export const rolePaths: Record<Role, string> = { CUSTOMER: '/musteri', BARBER_OWNER: '/isletme', EMPLOYEE: '/calisan', ADMIN: '/admin' }
