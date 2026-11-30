import { useRef, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Navigate, Link } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuthStore } from '../stores/authStore'
import { api } from '../services/api'
import { apiError } from '../services/apiError'
import { getUnreadCount } from '../features/customer/customerApi'
import './notifications.css'

interface Notice { id:number; type:string; title:string; message:string; referenceType:string|null; referenceId:number|null; read:boolean; readAt:string|null; createdAt:string }
interface NoticePage { content:Notice[]; page:number; totalPages:number; totalElements:number; hasNext:boolean; hasPrevious:boolean }
export function NotificationBell(){
 const user=useAuthStore(s=>s.user), generation=useAuthStore(s=>s.generation), tokens=useAuthStore(s=>s.tokens)
 const enabled=!!user&&!!tokens&&!(user.role==='EMPLOYEE'&&tokens.passwordChangeRequired)
 const count=useQuery({queryKey:['notifications',generation,user?.id,'count'],queryFn:({signal})=>getUnreadCount(signal),enabled,retry:false,refetchInterval:30000})
 if(!enabled)return null
 return <Link className="notification-bell" to="/bildirimler" aria-label={count.isSuccess?`Bildirimler, ${count.data} okunmamış`:'Bildirimler'}><span aria-hidden="true">🔔</span> Bildirimler {count.isSuccess&&count.data>0&&<b>{count.data>99?'99+':count.data}</b>}</Link>
}
export function NotificationsPage(){
 const user=useAuthStore(s=>s.user),tokens=useAuthStore(s=>s.tokens),generation=useAuthStore(s=>s.generation)
 if(!user||!tokens)return <Navigate to="/giris" replace/>
 if(user.role==='EMPLOYEE'&&tokens.passwordChangeRequired)return <Navigate to="/sifre-degistir" replace/>
 return <NoticeList key={generation} generation={generation} userId={user.id}/>
}
function NoticeList({generation,userId}:{generation:number;userId:number}){
 const [unread,setUnread]=useState(false),[page,setPage]=useState(0),[busy,setBusy]=useState(false)
 const lock=useRef(false),client=useQueryClient()
 const prefix=['notifications',generation,userId]
 const query=useQuery({queryKey:[...prefix,'list',unread,page],queryFn:async({signal})=>(await api.get<NoticePage>(unread?'/notifications/unread':'/notifications',{params:{page,size:20},signal})).data,retry:false,refetchInterval:30000})
 async function change(action:'read'|'delete'|'all',id?:number){
  if(lock.current)return
  if(action==='delete'&&!window.confirm('Bu bildirimi silmek istiyor musunuz?'))return
  if(action==='all'&&!window.confirm('Tüm bildirimler okundu olarak işaretlensin mi?'))return
  lock.current=true;setBusy(true)
  try{
   if(action==='delete')await api.delete(`/notifications/${id}`)
   else await api.patch(action==='all'?'/notifications/read-all':`/notifications/${id}/read`)
   if(useAuthStore.getState().generation!==generation)return
   if(action==='all'||action==='delete'||unread)setPage(0)
   await client.invalidateQueries({queryKey:prefix})
   toast.success('Bildirimler güncellendi.')
  }catch(error){if(useAuthStore.getState().generation===generation)toast.error(apiError(error))}
  finally{lock.current=false;setBusy(false)}
 }
 return <section className="notification-shell"><header><p className="eyebrow">BERBERAPP / BİLDİRİMLER</p><h1>Bildirim merkezi</h1><p>Randevularınız ve hesabınızla ilgili güncellemeler.</p></header><div className="notification-actions"><button aria-pressed={!unread} disabled={busy} onClick={()=>{setUnread(false);setPage(0)}}>Tümü</button><button aria-pressed={unread} disabled={busy} onClick={()=>{setUnread(true);setPage(0)}}>Okunmamış</button><button disabled={busy} onClick={()=>void change('all')}>Tümünü okundu işaretle</button><button disabled={busy||query.isFetching} onClick={()=>void query.refetch()}>Yenile</button></div>
 {query.isPending?<p role="status">Bildirimler yükleniyor…</p>:query.isError?<p role="alert">{apiError(query.error)}</p>:<><p>{query.data.totalElements} bildirim</p>{query.data.content.length===0&&<p>Gösterilecek bildirim yok.</p>}{query.data.content.map(n=><article key={n.id} className={`customer-card notification-item ${n.read?'':'notification-unread'}`}><div><small>{n.read?'Okundu':'Yeni'} · {n.createdAt.replace('T',' ').slice(0,16)}</small><h2>{n.title}</h2><p>{n.message}</p></div><div className="notification-actions">{!n.read&&<button disabled={busy} onClick={()=>void change('read',n.id)}>Okundu işaretle</button>}<button disabled={busy} onClick={()=>void change('delete',n.id)}>Sil</button></div></article>)}<div className="notification-actions"><button disabled={busy||page===0} onClick={()=>setPage(p=>Math.max(0,p-1))}>Önceki</button><span>Sayfa {page+1} / {Math.max(1,query.data.totalPages)}</span><button disabled={busy||!query.data.hasNext} onClick={()=>setPage(p=>p+1)}>Sonraki</button></div></>}
 </section>
}
