import { NotificationBell } from '../pages/NotificationsPage'
import './responsive.css'
import { useAuthStore } from '../stores/authStore'
import { logout } from '../features/auth/authService'
import { rolePaths } from '../features/auth/types'
import { toast } from 'sonner'
import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'
export function PublicLayout() {
 const {theme,toggleTheme}=useTheme()
 const user=useAuthStore(s=>s.user)
 const [open,setOpen]=useState(false)
 return <div className="site"><header className="nav"><Link className="logo" to="/">✂ BERBER<span>APP.</span></Link><button className="menu" onClick={()=>setOpen(!open)} aria-expanded={open}>Menü</button><nav className={open?'links open':'links'} onClick={()=>setOpen(false)}><Link to="/kesfet">Keşfet</Link><Link to="/#hizmetler">Hizmetler</Link><Link to="/#isletme">İşletmeler</Link><button onClick={toggleTheme} aria-label="Temayı değiştir">{theme==='dark'?'☀':'☾'}</button>{user?<><Link to={rolePaths[user.role]}>Panelim</Link><NotificationBell/><button onClick={()=>void logout().catch(()=>toast.error("Sunucuda çıkış doğrulanamadı."))}>Çıkış yap</button></>:<><Link to="/giris">Giriş yap</Link><Link className="gold-button" to="/kayit">Kayıt ol ↗</Link></>}</nav></header><main><Outlet /></main><footer className="footer"><Link className="logo" to="/">BERBER<span>APP.</span></Link><p>Tarzına zaman ayır.</p><small>© {new Date().getFullYear()} BerberApp</small></footer></div>
}
