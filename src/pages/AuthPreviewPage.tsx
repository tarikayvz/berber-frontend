import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { login, register as registerAccount } from '../features/auth/authService'
import { rolePaths } from '../features/auth/types'
import { useAuthStore } from '../stores/authStore'
import { apiError } from '../services/apiError'
import { toast } from 'sonner'

export function AuthPreviewPage({ register = false }: { register?: boolean }) {
  return <AuthForm key={String(register)} register={register} />
}

function AuthForm({ register }: { register: boolean }) {
  const navigate = useNavigate()
  const user = useAuthStore(s => s.user)
  const tokens = useAuthStore(s => s.tokens)
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const lock = useRef(false)
  if (user && tokens) return <Navigate replace to={tokens.passwordChangeRequired && user.role === 'EMPLOYEE' ? '/sifre-degistir' : rolePaths[user.role]} />
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (lock.current) return
    const fields = new FormData(event.currentTarget)
    const email = String(fields.get('email') ?? '').trim()
    const password = String(fields.get('password') ?? '')
    const name = String(fields.get('name') ?? '').trim()
    const phone = String(fields.get('phone') ?? '').trim()
    setError('')
    if (!password.trim() || new TextEncoder().encode(password).length > 72) { setError('Şifre boş olamaz ve 72 UTF-8 baytını geçemez.'); return }
    if (register && (!name || !phone || password.length < 8 || password !== fields.get('confirm'))) { setError('Ad ve telefon zorunludur. Şifre en az 8 karakter olmalı ve tekrar alanıyla eşleşmelidir.'); return }
    lock.current = true
    setBusy(true)
    try {
      if (register) {
        await registerAccount({ name, phone, email, password })
        toast.success('Hesabınız oluşturuldu. Giriş yapabilirsiniz.')
        navigate('/giris', { replace: true })
      } else {
        const data = await login({ email, password })
        toast.success('Hoş geldiniz!')
        navigate(data.role === 'EMPLOYEE' && data.passwordChangeRequired ? '/sifre-degistir' : rolePaths[data.role], { replace: true })
      }
    } catch (err) { setError(apiError(err)) }
    finally { lock.current = false; setBusy(false) }
  }
  return <section className="auth-preview auth-live">
    <div className="auth-photo auth-editorial"><div><span className="eyebrow">BERBERAPP / EST. 2026</span><h2>Tarzına<br/><em>zaman ayır.</em></h2><p>Yeni nesil randevu deneyimi.</p></div></div>
    <motion.div className="auth-content" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <span className="eyebrow">{register ? 'YENİ ÜYELİK' : 'ÜYE GİRİŞİ'}</span>
      <h2>{register ? 'Aramıza katıl.' : 'Tekrar hoş geldin.'}</h2>
      <p>{register ? 'Kendi tarzına uygun randevular için hesabını oluştur.' : 'Randevularını yönetmek için hesabına giriş yap.'}</p>
      <form className="auth-form" onSubmit={submit}>
        <fieldset disabled={busy}>
          {register && <label>Ad soyad<input name="name" autoComplete="name" required maxLength={255} /></label>}
          <label>E-posta<input name="email" type="email" autoComplete="email" required maxLength={255} placeholder="ornek@email.com" /></label>
          {register && <label>Telefon<input name="phone" type="tel" autoComplete="tel" required maxLength={30} /></label>}
          <label>Şifre<span className="auth-password"><input name="password" type={visible ? 'text' : 'password'} autoComplete={register ? 'new-password' : 'current-password'} required minLength={register ? 8 : undefined} maxLength={72}/><button type="button" aria-pressed={visible} onClick={() => setVisible(v => !v)}>{visible ? 'Gizle' : 'Göster'}</button></span></label>
          {register && <label>Şifre tekrar<input name="confirm" type={visible ? 'text' : 'password'} autoComplete="new-password" required minLength={8} maxLength={72}/></label>}
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="gold-button" type="submit" disabled={busy}>{busy ? 'İşleniyor…' : register ? 'Hesap oluştur ↗' : 'Giriş yap ↗'}</button>
        </fieldset>
      </form>
      {!busy && <p>{register ? 'Zaten hesabın var mı? ' : 'Henüz hesabın yok mu? '}<Link to={register ? '/giris' : '/kayit'}>{register ? 'Giriş yap' : 'Kayıt ol'}</Link></p>}
    </motion.div>
  </section>
}
