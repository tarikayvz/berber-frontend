import { useAuthStore } from '../stores/authStore'
import { logout } from '../features/auth/authService'
import { toast } from 'sonner'
export function SessionPage({ title }: { title: string }) {
  const user = useAuthStore((s) => s.user)
  return <section className="mx-auto max-w-4xl p-10"><h1 className="text-4xl font-bold">{title}</h1><p className="my-6">{user?.name} · Bu ekranın işlemleri sonraki aşamada eklenecek.</p><button className="gold-button" onClick={() => { void logout().catch(() => toast.error('Sunucuda oturum kapatma doğrulanamadı.')) }}>Çıkış yap</button></section>
}
