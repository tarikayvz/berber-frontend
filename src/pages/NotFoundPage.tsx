import { Link } from 'react-router-dom'
export function NotFoundPage() { return <section><h1 className="text-4xl font-bold">404</h1><p className="my-4">Sayfa bulunamadı.</p><Link className="underline" to="/">Ana sayfaya dön</Link></section> }
