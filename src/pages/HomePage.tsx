import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
const services=[{name:'Saç kesimi',desc:'Klasikten moderne, sana özel stil.',image:'photo-1503951914875-452162b0f3f1'},{name:'Sakal tasarımı',desc:'Keskin hatlar, özenli detaylar.',image:'photo-1621605815971-fbc98d665033'},{name:'Bakım & stil',desc:'Kendine ayırdığın en iyi zaman.',image:'photo-1599351431202-1e0f0137899a'}]
const photo=(id:string)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`
export function HomePage(){
 const {hash}=useLocation(); const reduced=useReducedMotion()
 useEffect(()=>{if(hash) document.getElementById(hash.slice(1))?.scrollIntoView({behavior:'instant'})},[hash])
 return <><section className="hero-premium"><div className="hero-content"><motion.div initial={reduced?false:{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.65}}><p className="eyebrow">EST. 2026 / YENİ NESİL RANDEVU</p><h1>Tarzını keşfet.<br/><em>Zamanını yönet.</em></h1><p className="hero-copy">İyi görünmek için bekleme. Sana uygun berberi keşfet, zamanını seç ve kendine vakit ayır.</p><div className="actions"><Link className="gold-button" to="/kesfet">Berberleri keşfet ↗</Link><a className="outline-button" href="#nasil">Nasıl çalışır?</a></div></motion.div></div><div className="hero-note">01 / THE ART OF GROOMING</div></section>
 <section className="strip"><span>01 &nbsp; Sana uygun işletme</span><span>02 &nbsp; Kolay randevu</span><span>03 &nbsp; Zaman senin</span></section>
 <section id="hizmetler" className="section"><p className="eyebrow">KENDİNE İYİ BAK</p><h2>Her detayda <em>ustalık.</em></h2><div className="service-grid">{services.map((s,i)=><motion.article className="service" key={s.name} initial={reduced?false:{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:reduced?0:i*.12}}><img src={photo(s.image)} alt={s.name+' temsili fotoğrafı'} loading="lazy"/><div><small>0{i+1}</small><h3>{s.name}</h3><p>{s.desc}</p></div></motion.article>)}</div></section>
 <section id="kesfet" className="section discovery"><p className="eyebrow">YAKININDAKİ USTALAR</p><h2>Yeni stilin <em>burada başlar.</em></h2><p>Şehir ve ilçene göre işletmeleri keşfet.</p><Link className="gold-button" to="/kesfet">İşletmeleri keşfet ↗</Link></section>
 <section id="nasil" className="section"><p className="eyebrow">ÜÇ BASİT ADIM</p><h2>Beklemek yok.</h2><div className="steps">{['Berberini seç','Saatini belirle','Randevunu oluştur'].map((s,i)=><article key={s}><span>0{i+1}.</span><h3>{s}</h3></article>)}</div></section>
 <section id="isletme" className="business section"><p className="eyebrow">İŞLETME SAHİPLERİNE</p><h2>Ustalığın işin olsun.<br/>Gerisini kolaylaştıralım.</h2><Link className="gold-button" to="/kayit">Platforma katıl ↗</Link></section></>
}
