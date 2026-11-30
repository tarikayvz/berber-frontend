import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getShops } from '../features/customer/customerApi'
import { apiError } from '../services/apiError'
const normalize=(s:string)=>s.toLocaleLowerCase('tr-TR').trim()
export function DiscoverPage(){
 const [search,setSearch]=useState('');const [city,setCity]=useState('');const [district,setDistrict]=useState('')
 const query=useQuery({queryKey:['public','shops'],queryFn:({signal})=>getShops(signal),retry:false});const shops=query.data??[]
 const cities=[...new Set(shops.map(s=>s.city))].sort((a,b)=>a.localeCompare(b,'tr'));const districts=[...new Set(shops.filter(s=>!city||s.city===city).map(s=>s.district))].sort((a,b)=>a.localeCompare(b,'tr'))
 const filtered=shops.filter(s=>(!city||s.city===city)&&(!district||s.district===district)&&normalize([s.name,s.city,s.district,s.address,s.description??''].join(' ')).includes(normalize(search)))
 return <section className="customer-shell"><div className="customer-banner"><p className="eyebrow">YENİ STİLİN BURADA</p><h1>Berberleri keşfet.</h1><p>Şehrindeki işletmeleri bul, kendine uygun ustayı keşfet.</p></div><div className="customer-filters"><label>İşletme ara<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="İsim veya adres"/></label><label>Şehir<select value={city} onChange={e=>{setCity(e.target.value);setDistrict('')}}><option value="">Tüm şehirler</option>{cities.map(c=><option key={c}>{c}</option>)}</select></label><label>İlçe<select value={district} onChange={e=>setDistrict(e.target.value)}><option value="">Tüm ilçeler</option>{districts.map(d=><option key={d}>{d}</option>)}</select></label><button className="gold-button" onClick={()=>{setSearch('');setCity('');setDistrict('')}}>Temizle</button></div>{query.isPending?<p role="status">İşletmeler yükleniyor…</p>:query.isError?<p role="alert">{apiError(query.error)} <button onClick={()=>void query.refetch()}>Tekrar dene</button></p>:<><p>{filtered.length} işletme bulundu</p><div className="customer-grid">{filtered.map(s=><article className="customer-card shop-card" key={s.id}><div className="shop-cover"><span>Temsili görsel</span></div><div className="shop-body"><p>{s.city} / {s.district}</p><h3>{s.name}</h3><p>{s.address}</p>{s.description&&<p>{s.description}</p>}{s.phone&&<p>Telefon: {s.phone}</p>}<Link className="gold-button" to={`/musteri/randevu/${s.id}`}>Randevu al</Link></div></article>)}</div>{!filtered.length&&<p>Aramana uygun işletme bulunamadı.</p>}</>}</section>
}
