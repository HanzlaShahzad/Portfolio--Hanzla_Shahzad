'use client'
import {useState,useEffect,useRef} from 'react'
import {Download,Mail,Phone,Menu,X,Plus,Minus,Copy,Check,Send,MessagesSquare,BrainCircuit,Workflow,Layers3,Pause,Play} from 'lucide-react'
import {projects,retrieve} from './data'
const githubUrl='https://github.com/HanzlaShahzad', linkedin='https://www.linkedin.com/in/hanzla-shahzad', email=process.env.NEXT_PUBLIC_EMAIL, phone=process.env.NEXT_PUBLIC_PHONE
const nav=['Home','Projects','Expertise','Experience']
const services=[
[Layers3,'Full-stack development','I build web applications in Next.js and Node.js, from the first screen to the database. For ShopNest, that included product data, permissions and Stripe checkout.'],
[MessagesSquare,'RAG & semantic search','For ShopNest support, I split store policies into searchable passages. Pinecone retrieves relevant text so the assistant can check a return request against the policy.'],
[Workflow,'Agentic AI','I use LangGraph to route requests, maintain state and pause workflows for human review. A policy question can follow a different path from an order lookup.'],
[BrainCircuit,'Generative AI','I connect language models to applications with LangChain and Ollama. Structured responses let the app distinguish a supported answer from a question it needs to pass on.']]
function Search(){
 const [result,set]=useState(null),[pending,busy]=useState(false),[query,type]=useState('')
 async function search(q){
  if(!q.trim()||pending)return
  type(q);busy(true);set(null)
  const top=retrieve(q)[0]
  try{
   if(process.env.NEXT_PUBLIC_API_URL){
    const res=await fetch(process.env.NEXT_PUBLIC_API_URL+'/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q}),signal:AbortSignal.timeout(12500)})
    if(res.ok){set(await res.json());return}
   }
   set(top||{source:'No match',text:'Try a project name, a technology or “experience”. You can also email me directly.'})
  }catch{set(top||{source:'Search',text:'No matching record. Try a different keyword.'})}finally{busy(false)}
 }
 return <aside><h3>Explore my background</h3><div className="chips">{['ShopNest','AI workflows','Technical skills','Education'].map(q=><button disabled={pending} key={q} onClick={()=>search(q)}>{q}</button>)}</div><form onSubmit={e=>{e.preventDefault();search(query)}}><input maxLength={300} aria-label="Search portfolio" value={query} onChange={e=>type(e.target.value)} placeholder="Search my projects and experience"/><button aria-label="Search" disabled={pending||!query.trim()}><Send size={19}/></button></form><div aria-live="polite">{pending?'Searching…':result&&<p><b>{result.source}</b><br/>{result.text}</p>}</div></aside>
}
export default function Portfolio({children,github}){
 const [open,toggle]=useState(false),[active,change]=useState('Home'),[copy,copied]=useState(false),[pause,stop]=useState(false)
 const art=useRef(null)
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)');stop(media.matches)
  const sections=[...document.querySelectorAll('section[id]')]
  function scroll(){change(sections.filter(el=>el.getBoundingClientRect().top<=innerHeight*.4).pop()?.id||'Home')}
  scroll();addEventListener('scroll',scroll,{passive:true})
  const watch=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}))
  document.querySelectorAll('.reveal').forEach(el=>watch.observe(el))
  if(process.env.NEXT_PUBLIC_API_URL)fetch(process.env.NEXT_PUBLIC_API_URL+'/api/visit',{method:'POST'}).catch(()=>{})
  return ()=>{removeEventListener('scroll',scroll);watch.disconnect()}
 },[])
 function move(e){if(!pause&&e.pointerType==='mouse'){const a=art.current;a.style.setProperty('--dx',((e.clientX/innerWidth-.5)*20)+'px');a.style.setProperty('--dy',((e.clientY/innerHeight-.5)*14)+'px')}}
 return <div className={pause?'paused':''} onPointerMove={move}>
 <header><div className="wrap top"><a className="brand" href="#Home" aria-label="Hanzla Shahzad home">HS<span>.</span></a><nav className={open?'open':''}>{nav.map(n=><a key={n} href={'#'+n} aria-current={active===n?'location':undefined} onClick={()=>toggle(false)}>{n}</a>)}</nav><a className="talk" href="#Contact" onClick={()=>toggle(false)}>Let's talk <Mail size={17}/></a><button className="mobile" aria-expanded={open} aria-label="Navigation" onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></div></header>
 <main>
 <section id="Home" className="hero"><div className="wrap scene">
 <div className="intro"><div className="status"><i/>Available for work</div>
 <h1>Hanzla<br/>Shahzad<span>.</span></h1>
 <h2>Full-Stack <span>&</span> AI Developer</h2>
 <p>I build web apps with Next.js and Node.js, and AI assistants that answer questions using your data.</p>
 <div className="actions"><a className="cta" href="#Projects">View projects</a>{process.env.NEXT_PUBLIC_CV?<a className="secondary" download href={process.env.NEXT_PUBLIC_CV}><Download size={18}/>Download CV</a>:<a className="secondary" href={linkedin}>LinkedIn</a>}</div>
 <div className="social"><a href={githubUrl} aria-label="GitHub"><svg viewBox="0 0 24 24"><path d={github}/></svg></a><a href={linkedin} aria-label="LinkedIn"><b>in</b></a>{email&&<a href={'mailto:'+email} aria-label="Email"><Mail/></a>}{phone&&<a href={'tel:'+phone} aria-label="Call Hanzla"><Phone size={21}/></a>}</div></div>
 <div className="art" ref={art}><div className="sky" aria-hidden="true"><div className="sun"/><div className="orbit"/><div className="orbit second"/><div className="orbit third"/><div className="matrix"/></div>
 {process.env.NEXT_PUBLIC_PORTRAIT?<img src={process.env.NEXT_PUBLIC_PORTRAIT} fetchPriority="high" alt="Hanzla Shahzad"/>:<div className="monogram">HS.</div>}
 <button className="motion" aria-label={pause?'Play animations':'Pause animations'} title={pause?'Play animations':'Pause animations'} onClick={()=>stop(!pause)}>{pause?<Play size={15}/>:<Pause size={15}/>}</button></div>
 </div></section>
 <div className="strip"><div className="wrap">{children}</div></div>
 <section id="Projects" className="wrap block reveal"><h2>Selected projects<span>.</span></h2>
 {projects.map((p,i)=><article key={p.title}><div className={'cover c'+i} aria-hidden="true">{i===0?<div className="bag">S</div>:i===1?<div className="wire">CW</div>:<div className="calendar">{Array.from({length:21},(_,i)=><small key={i}>{i+1}</small>)}</div>}</div><div><label>{p.category}</label><h3>{p.title}</h3><p>{p.desc}</p><details><summary>Project details <Plus/><Minus/></summary><p>{p.detail}</p><strong>{p.tools}</strong></details><div className="links">{p.site&&<a href={p.site}>Live site</a>}<a href={githubUrl+'/'+p.repo}>Source code</a></div></div></article>)}</section>
 <section id="Expertise" className="wrap block reveal"><h2>Expertise<span>.</span></h2><div className="grid">{services.map(([Icon,title,desc])=><div key={title}><Icon size={32}/><h3>{title}</h3><p>{desc}</p></div>)}</div></section>
 <section id="Experience" className="wrap block reveal"><h2>Experience<span>.</span></h2><div className="history"><div><label>Sep 2026 – Present</label><h3>Full Stack Developer</h3><b>CodeWire Solutions Ltd.</b><p>I develop REST APIs, manage role-based access and use Redis to cache data and limit requests. I also work with Docker and Cloudflare to deploy web applications.</p><label>Aug 2022 – Jul 2026</label><h3>BS Software Engineering</h3><p>COMSATS Institute of Information Technology</p></div><Search/></div></section>
 <section id="Contact" className="wrap block reveal"><h2>Let's talk<span>.</span></h2><p>Open to full-stack and applied AI roles.</p>{email&&<div className="address"><a href={email?'mailto:'+email:linkedin}>{email}</a><button aria-label={copy?'Email copied':'Copy email'} onClick={async()=>{try{await navigator.clipboard.writeText(email);copied(true);setTimeout(()=>copied(false),2000)}catch{location.href='mailto:'+email}}}>{copy?<Check/>:<Copy/>}</button></div>}<a href={phone?'tel:'+phone:linkedin}>{phone||'LinkedIn'}</a></section>
 </main><footer className="wrap"><a href="#Home">© Hanzla Shahzad</a><a href={githubUrl}>GitHub</a><a href={linkedin}>LinkedIn</a></footer></div>
}
