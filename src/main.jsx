import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {T,S,L} from './content';
import './style.css';
const phone='+917510284080', wa='https://wa.me/917510284080';
const pairs={
 eyebrow:['Psychological counselling & mental wellbeing','മനഃശാസ്ത്ര കൗൺസിലിംഗും മാനസികാരോഗ്യവും'],
 heroA:["You don’t have to","എല്ലാം ഒറ്റയ്ക്ക്"],
 heroB:["figure it all out alone.","നേരിടേണ്ടതില്ല."],
 heroText:['A welcoming space to talk, understand what you’re experiencing, and explore a way forward. At your pace, in your own language.','നിങ്ങളുടെ അനുഭവങ്ങൾ തുറന്നുപറയാനും മനസ്സിലാക്കാനും മുന്നോട്ടുള്ള വഴി കണ്ടെത്താനും സൗഹൃദപരമായ ഒരിടം. നിങ്ങളുടെ സമയത്തും ഭാഷയിലും.'],
 contactCTA:['Start a conversation','സംസാരിച്ചു തുടങ്ങാം'],
 explore:['Explore services','സേവനങ്ങൾ കാണാം'],
 support:['Respectful listening','മാന്യമായി കേൾക്കുന്നു'],
 pace:['At your own pace','നിങ്ങളുടെ സൗകര്യത്തിന്'],
 bilingual:['English & Malayalam','ഇംഗ്ലീഷും മലയാളവും'],
 servicesHeading:['Support for what matters to you.','നിങ്ങൾക്ക് പ്രധാനപ്പെട്ട കാര്യങ്ങൾക്ക് പിന്തുണ.'],
 servicesSub:['Choose what feels relevant. You don’t need to have everything figured out before reaching out.','നിങ്ങൾക്ക് അനുയോജ്യമായത് തിരഞ്ഞെടുക്കാം. ബന്ധപ്പെടുന്നതിനു മുമ്പ് എല്ലാം വ്യക്തമായിരിക്കണമെന്നില്ല.'],
 all:['All services','എല്ലാ സേവനങ്ങളും'],
 notSure:['Not sure which service to choose?','ഏത് സേവനം തിരഞ്ഞെടുക്കണമെന്ന് അറിയില്ലേ?'],
 askUs:['We can discuss your options together.','ഒരുമിച്ച് വഴികൾ ചർച്ച ചെയ്യാം.'],
 aboutSmall:['ABOUT BRAINWIZ','ബ്രെയിൻവിസിനെക്കുറിച്ച്'],
 aboutH:['A place where you can feel heard.','നിങ്ങൾക്ക് തുറന്നുപറയാൻ ഒരിടം.'],
 aboutP:['Brainwiz offers supportive counselling conversations for individuals, couples, children and families. We focus on understanding your concerns with respect and care.','വ്യക്തികൾക്കും ദമ്പതികൾക്കും കുട്ടികൾക്കും കുടുംബങ്ങൾക്കും ബ്രെയിൻവിസ് കൗൺസിലിംഗ് പിന്തുണ നൽകുന്നു. നിങ്ങളുടെ ആശങ്കകൾ മാന്യമായും കരുതലോടെയും മനസ്സിലാക്കുകയാണ് ലക്ഷ്യം.'],
 clinician:['Salma Farisha','സൽമ ഫരീഷ'],
 credential:['MSc Psychology','എം.എസ്.സി. സൈക്കോളജി'],
 meet:['At Brainwiz','ബ്രെയിൻവിസിൽ'],
 journeyHeading:['Taking the first step, made simpler.','ആദ്യ ചുവട് എളുപ്പമാക്കാം.'],
 journeySub:['You can ask questions before deciding whether counselling is right for you.','കൗൺസിലിംഗ് നിങ്ങൾക്ക് അനുയോജ്യമാണോ എന്ന് തീരുമാനിക്കുന്നതിന് മുമ്പ് ചോദ്യങ്ങൾ ചോദിക്കാം.'],
 faq:['A few things you may be wondering.','നിങ്ങൾക്ക് ഉണ്ടാകാവുന്ന ചില ചോദ്യങ്ങൾ.'],
 contactH:['Whenever you’re ready, we’re here to talk.','നിങ്ങൾ തയ്യാറാകുമ്പോൾ, നമുക്ക് സംസാരിക്കാം.'],
 contactP:['Request a conversation, or call or message us directly. You don’t need to share private experiences in this form.','ഒരു സംഭാഷണത്തിനായി അപേക്ഷിക്കാം, അല്ലെങ്കിൽ നേരിട്ട് വിളിക്കുകയോ സന്ദേശം അയക്കുകയോ ചെയ്യാം. സ്വകാര്യ അനുഭവങ്ങൾ ഈ ഫോമിൽ പങ്കുവെക്കേണ്ടതില്ല.'],
 call:['Call us','വിളിക്കാം'], chat:['WhatsApp us','വാട്ട്സ്ആപ്പ് ചെയ്യാം'],
 formH:['Request a callback or email','വിളിക്കാനോ ഇമെയിൽ അയക്കാനോ അപേക്ഷിക്കാം'],
 choose:['Choose a service','സേവനം തിരഞ്ഞെടുക്കുക'], unsure:['Not sure yet','ഇതുവരെ തീരുമാനിച്ചിട്ടില്ല'],
 anytime:['Any time','ഏത് സമയത്തും'], contactMethod:['How should we contact you?','എങ്ങനെ ബന്ധപ്പെടണം?'],
 off:['Online enquiries are not available yet. Please call or WhatsApp us directly.','ഓൺലൈൻ അന്വേഷണങ്ങൾ ഇപ്പോൾ ലഭ്യമല്ല. നേരിട്ട് വിളിക്കുകയോ വാട്ട്സ്ആപ്പ് ചെയ്യുകയോ ചെയ്യുക.'],
 privacy:['Privacy & enquiries','സ്വകാര്യതയും അന്വേഷണങ്ങളും'],
 privacyText:['When the online enquiry service is enabled, your name, contact detail, chosen service and preferred time will be processed to respond to your enquiry. AWS will process the request for delivery. Please do not include sensitive medical details. Contact Brainwiz by phone to discuss access or deletion of your information.','ഓൺലൈൻ സേവനം പ്രവർത്തിക്കുമ്പോൾ നിങ്ങളുടെ പേര്, ബന്ധപ്പെടൽ വിവരം, സേവനം, സമയം എന്നിവ മറുപടി നൽകാൻ ഉപയോഗിക്കും. അഭ്യർത്ഥന കൈമാറാൻ AWS ഉപയോഗിക്കും. സ്വകാര്യ ചികിത്സാ വിവരങ്ങൾ നൽകാതിരിക്കുക. വിവരങ്ങൾ ലഭിക്കാനോ നീക്കം ചെയ്യാനോ ബ്രെയിൻവിസിൽ വിളിക്കുക.'],
 emergency:['This website is not an emergency service. If you are in immediate danger, contact local emergency services.','ഈ വെബ്സൈറ്റ് അടിയന്തര സേവനമല്ല. ഉടനടി അപകടത്തിലാണെങ്കിൽ പ്രാദേശിക അടിയന്തര സേവനങ്ങളെ ബന്ധപ്പെടുക.'],
 group1:['Personal wellbeing','വ്യക്തിഗത ക്ഷേമം'], group2:['Relationships & family','ബന്ധങ്ങളും കുടുംബവും'], group3:['Children & learning','കുട്ടികളും പഠനവും'], group4:['Therapeutic support','തെറാപ്പി പിന്തുണ'],group5:['Programmes & growth','പരിപാടികളും വളർച്ചയും'],
 g1:['For worry, low mood, stress or personal challenges.','ആശങ്ക, വിഷമം, സമ്മർദ്ദം, വ്യക്തിഗത വെല്ലുവിളികൾ.'],
 g2:['For understanding each other and navigating change.','പരസ്പരം മനസ്സിലാക്കാനും മാറ്റങ്ങളെ നേരിടാനും.'],
 g3:['For children, adults and their learning needs.','കുട്ടികളുടെയും മുതിർന്നവരുടെയും പഠന ആവശ്യങ്ങൾക്ക്.'],
 g4:['Explore suitable therapeutic options with the centre.','അനുയോജ്യമായ തെറാപ്പി മാർഗങ്ങൾ ചർച്ച ചെയ്യാം.'],
 g5:['For groups, awareness and personal growth.','കൂട്ടായ്മകൾക്കും ബോധവൽക്കരണത്തിനും വളർച്ചയ്ക്കും.'],
 location:['Visit Brainwiz','ബ്രെയിൻവിസ് സന്ദർശിക്കാം'],
 address:['UKC, Kakkenchery, near Calicut University, Chelembra, Kerala 673634','യു.കെ.സി., കാക്കഞ്ചേരി, കാലിക്കറ്റ് യൂണിവേഴ്സിറ്റിക്ക് സമീപം, ചേലേമ്പ്ര, കേരളം 673634'],
 branchOne:['Kakkenchery','കാക്കഞ്ചേരി'],
 branchTwo:['Naduvattam','നടുവട്ടം'],
 addressTwo:['Naduvattam Rd, Naduvattum, Kozhikode, Keralam 673015','നടുവട്ടം റോഡ്, നടുവട്ടം, കോഴിക്കോട്, കേരളം 673015'],
 emailLabel:['Email','ഇമെയിൽ'],
}
const faq=[
[['Do I have to know which service I need?','ഏത് സേവനമാണ് വേണ്ടതെന്ന് അറിയണമോ?'],['No. You can contact us to discuss your concerns and ask about suitable options.','വേണ്ട. നിങ്ങളുടെ ആശങ്കകൾ ചർച്ച ചെയ്യാനും അനുയോജ്യമായ മാർഗങ്ങൾ ചോദിക്കാനും ഞങ്ങളെ ബന്ധപ്പെടാം.']],
[['Do I need to share my personal story online?','എന്റെ സ്വകാര്യ അനുഭവങ്ങൾ ഓൺലൈനിൽ പറയണമോ?'],['No. The initial enquiry only asks for contact information and your preferred service.','വേണ്ട. ആദ്യ അന്വേഷണത്തിൽ ബന്ധപ്പെടൽ വിവരങ്ങളും നിങ്ങൾക്ക് ആവശ്യമുള്ള സേവനവും മാത്രമാണ് ചോദിക്കുന്നത്.']],
[['Can I enquire in Malayalam?','മലയാളത്തിൽ അന്വേഷിക്കാമോ?'],['Yes. You can browse this website in Malayalam or English and use your preferred language when reaching out.','അതെ. വെബ്സൈറ്റ് മലയാളത്തിലോ ഇംഗ്ലീഷിലോ ഉപയോഗിക്കാം; ബന്ധപ്പെടുമ്പോൾ ഇഷ്ടമുള്ള ഭാഷ തിരഞ്ഞെടുക്കാം.']],
[['How do I find out about availability and fees?','സെഷൻ സമയവും ഫീസും എങ്ങനെ അറിയാം?'],['Call or WhatsApp Brainwiz to ask about current availability, fees and suitable session options.','നിലവിലെ സമയം, ഫീസ്, അനുയോജ്യമായ സെഷൻ എന്നിവ അറിയാൻ ബ്രെയിൻവിസിൽ വിളിക്കുകയോ വാട്ട്സ്ആപ്പ് ചെയ്യുകയോ ചെയ്യുക.']]
];
const groups=[['group1','g1',[1,9,10],'mind'],['group2','g2',[0,2,4,5,8],'family'],['group3','g3',[3,11],'learning'],['group4','g4',[6,7],'therapy'],['group5','g5',[12,13],'growth']];
function CategoryIcon({name}){
 const artwork={
  mind:<><path d="M12 18.5 5.2 12A4.2 4.2 0 0 1 12 7.3 4.2 4.2 0 0 1 18.8 12Z"/><path d="M8.2 12h2l1-2.3 1.8 4.5 1.2-2.2h1.6"/></>,
  family:<><circle cx="7.5" cy="7" r="2.5"/><circle cx="16.5" cy="7" r="2.5"/><path d="M2.5 18v-2a5 5 0 0 1 10 0v2M12 18v-2a4.5 4.5 0 0 1 9 0v2"/><circle cx="12" cy="13" r="1.8" fill="currentColor" stroke="none"/></>,
  learning:<><path d="M12 6.2C9.1 4.2 5.5 4.2 2.8 5.2v13c3.2-1.2 6.5-.9 9.2 1.1 2.7-2 6-2.3 9.2-1.1v-13c-2.7-1-6.3-1-9.2 1Z"/><path d="M12 6.2v13.1M6 9.1l3 .3M6 12.6l3 .3M15 9.4l3-.3M15 12.9l3-.3"/></>,
  therapy:<><path d="M4 4.5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5.5 4v-4H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z"/><path d="M12 13.7 8.7 10.6a2 2 0 0 1 3.3-2.2 2 2 0 0 1 3.3 2.2Z"/></>,
  growth:<><path d="M12 21V10M12 15C5 15 3 10 4 5c6 0 9 3 8 10ZM12 11C12 5 16 3 21 3c0 6-4 9-9 8ZM5 21h14"/></>
 };
 return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{artwork[name]}</svg>;
}
function ServiceArrow(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>}
const socialIcons={instagram:'/assets/icons/instagram.svg',facebook:'/assets/icons/facebook.svg',linkedin:'/assets/icons/linkedin.svg',whatsapp:'/assets/icons/whatsapp.svg',phone:'/assets/icons/phone.svg'};
const ids=['home','services','about','journey','faq','contact'];
const nav=[['Home','ഹോം'],['Services','സേവനങ്ങൾ'],['About','ഞങ്ങളെക്കുറിച്ച്'],['How it works','പ്രവർത്തനരീതി'],['FAQs','ചോദ്യങ്ങൾ'],['Contact','ബന്ധപ്പെടുക']];
const social=[['instagram','https://www.instagram.com/brainwiz_talks/','Instagram'],['facebook','https://www.facebook.com/people/BrainWiz-Talks/61589766700554/','Facebook'],['linkedin',import.meta.env.VITE_LINKEDIN_URL,'LinkedIn'],['whatsapp',wa,'WhatsApp'],['phone','tel:'+phone,'Phone']];
function App(){
 const [lang,setLang]=useState(()=>{try{return localStorage.getItem('brainwiz-language')==='ml'?1:0}catch{return 0}}),[menu,setMenu]=useState(false),[active,setActive]=useState('home'),[filter,setFilter]=useState(-1),[selected,setSelected]=useState(''),[method,setMethod]=useState('mobile'),[contact,setContact]=useState(''),[status,setStatus]=useState(''),[busy,setBusy]=useState(false);
 const form=useRef(null), api=import.meta.env.VITE_API_BASE_URL?.replace(/\/$/,'');
 const t=k=>(pairs[k]||T[k])[lang];
 useEffect(()=>{if(!menu)return;const close=e=>{if(e.key==='Escape'){setMenu(false);document.querySelector('.glass-header .menu')?.focus()}};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[menu]);
 useEffect(()=>{document.documentElement.lang=lang?'ml':'en';try{localStorage.setItem('brainwiz-language',lang?'ml':'en')}catch{}},[lang]);
 useEffect(()=>{let cb=()=>{const y=window.scrollY+160;let section='home';for(const id of ids){if(document.getElementById(id).offsetTop<=y)section=id}if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-60)section='contact';setActive(section)};window.addEventListener('scroll',cb,{passive:true});cb();return()=>window.removeEventListener('scroll',cb)},[]);
 const selectService=i=>{setSelected(S[i][0]);setStatus('');document.getElementById('contact').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
 async function submit(e){
 e.preventDefault(); if(busy)return;
 const d=new FormData(e.currentTarget),name=String(d.get('name')||'').trim(),value=contact.trim().replace(method==='mobile'?/[\s-]/g:/$^/g,'');
 if(name.length<2||!selected||!d.get('consent')||!(method==='mobile'?/^(?:\+91|91|0)?[6-9]\d{9}$/.test(value):/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))){setStatus('bad');return}
 if(!api){setStatus('off');return}
 setBusy(true);setStatus('wait');
 try{const r=await fetch(api+'/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,contactType:method,contact:value,service:selected,preferredTime:d.get('time'),language:lang?'ml':'en',consent:true,website:d.get('website')}),signal:AbortSignal.timeout(15000)});const body=await r.json();if(!r.ok||body.success!==true)throw Error();setStatus('ok');form.current.reset();setContact('');setSelected('');setMethod('mobile')}catch{setStatus('off')}finally{setBusy(false)}
 }
 return <>
 <a className="skip" href="#main">{lang?'പ്രധാന ഉള്ളടക്കത്തിലേക്ക്':'Skip to content'}</a>
 <header className="glass-header"><div className="header-inner"><a className="brand" href="#home" aria-label="Brainwiz home" onClick={()=>setMenu(false)}><img src="/assets/logo-0.webp" alt=""/><span><b>Brainwiz</b><small>{lang?'സൈക്കോളജിക്കൽ കൗൺസിലിംഗ് സെന്റർ':'Psychological Counselling Center'}</small></span></a>
 <nav id="primary-navigation" className={menu?'open':''} aria-label={lang?'നാവിഗേഷൻ':'Navigation'}>{ids.map((id,i)=><a key={id} className={active===id?'active':''} aria-current={active===id?'location':undefined} href={'#'+id} onClick={()=>setMenu(false)}>{nav[i][lang]}</a>)}</nav>
 <div className="header-actions"><div className="languages" aria-label="Language"><button lang="en" aria-pressed={!lang} onClick={()=>{setLang(0);setMenu(false)}}>English</button><button lang="ml" aria-pressed={!!lang} onClick={()=>{setLang(1);setMenu(false)}}>മലയാളം</button></div><a className="btn small head-cta" href="#contact">{t('contactCTA')}</a><button className="menu" aria-label={lang?(menu?'മെനു അടയ്ക്കുക':'മെനു തുറക്കുക'):(menu?'Close menu':'Open menu')} aria-expanded={menu} aria-controls="primary-navigation" onClick={()=>setMenu(!menu)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">{menu?<path d="m6 6 12 12M18 6 6 18"/>:<path d="M5 7h14M5 12h14M5 17h14"/>}</svg></button></div></div></header>
 <main id="main">
 <section id="home" className="hero wrap"><div className="hero-copy"><p className="eyebrow">{t('eyebrow')}</p><h1>{t('heroA')}<br/><em>{t('heroB')}</em></h1><p className="lead">{t('heroText')}</p><div className="actions"><a className="btn" href="#contact">{t('contactCTA')}</a><a className="btn secondary" href="#services">{t('explore')}</a></div><p className="comfort">{lang?'ആദ്യം ചോദ്യങ്ങൾ ചോദിക്കാം. സെഷൻ തീരുമാനിക്കേണ്ടതില്ല.':'Ask a question first. There’s no obligation to book.'}</p></div><div className="hero-art"><img src="/assets/hero.webp" alt={lang?'കൗൺസിലിംഗ് സംഭാഷണത്തിന്റെ ചിത്രീകരണം':'Soft 3D illustration of a hijab-wearing counsellor talking with a visitor'}/></div></section>
 <section className="trust"><div className="wrap trust-inner"><span><b>♡</b> {t('support')}</span><span><b>◷</b> {t('pace')}</span><span><b>◎</b> {t('bilingual')}</span></div></section>
 <section id="services" className="section wrap"><div className="section-heading"><p className="eyebrow">{nav[1][lang]}</p><h2>{t('servicesHeading')}</h2><p>{t('servicesSub')}</p></div><div className="filters" aria-label="Service categories"><button className={filter===-1?'chosen':''} onClick={()=>setFilter(-1)} aria-pressed={filter===-1}>{t('all')}</button>{groups.map((g,i)=><button key={i} className={filter===i?'chosen':''} onClick={()=>setFilter(i)} aria-pressed={filter===i}>{t(g[0])}</button>)}</div>
 <div className="service-grid">{groups.map((g,i)=>(filter===-1||filter===i)&&<article className={'category category-'+i} key={i}><div className="category-head"><span className="orb" aria-hidden="true"><CategoryIcon name={g[3]}/></span><div><h3>{t(g[0])}</h3><p>{t(g[1])}</p></div></div><div className="service-list">{g[2].map(j=><button className="service" key={j} onClick={()=>selectService(j)}><span><strong>{S[j][lang]}</strong><small>{S[j][2+lang]}</small></span><span className="service-arrow" aria-hidden="true"><ServiceArrow/></span></button>)}</div></article>)}</div>
 <div className="unsure"><div><strong>{t('notSure')}</strong><p>{t('askUs')}</p></div><a href="#contact" className="btn secondary" onClick={()=>setSelected('Not sure yet')}>{t('contactCTA')}</a></div></section>
 <section id="about" className="about"><div className="wrap about-inner"><div className="about-art"><img loading="lazy" src="/assets/wellness.webp" alt={lang?'കരുതലിന്റെയും വളർച്ചയുടെയും ചിത്രീകരണം':'Soft 3D illustration of hands supporting a heart and plant'}/></div><div><p className="eyebrow">{t('aboutSmall')}</p><h2>{t('aboutH')}</h2><p className="lead">{t('aboutP')}</p><div className="profile"><img src="/assets/logo-0.webp" alt=""/><div><h3>{t('clinician')}</h3><p>{t('credential')}</p></div></div><div className="values">{L.values[lang].map(s=>{const [h,p]=s.split('|');return <div key={h}><b>✓ {h}</b><p>{p}</p></div>})}</div></div></div></section>
 <section id="journey" className="section wrap"><div className="section-heading"><p className="eyebrow">{nav[3][lang]}</p><h2>{t('journeyHeading')}</h2><p>{t('journeySub')}</p></div><ol className="journey">{L.steps[lang].map((s,i)=>{const[h,p]=s.split('|');return <li key={h}><span className="step-number">{i+1}</span><h3>{h}</h3><p>{p}</p></li>})}</ol></section>
 <section className="reassure"><div className="wrap"><h2>{T.eh[lang]}</h2><p>{T.ep[lang]}</p><a className="btn light" href="#contact">{t('contactCTA')}</a></div></section>
 <section id="faq" className="section wrap faq"><div><p className="eyebrow">{nav[4][lang]}</p><h2>{t('faq')}</h2></div><div>{faq.map(([q,a],i)=><details key={i}><summary>{q[lang]}<span aria-hidden="true">+</span></summary><p>{a[lang]}</p></details>)}</div></section>
 <section id="contact" className="contact"><div className="wrap contact-inner"><div><p className="eyebrow">{nav[5][lang]}</p><h2>{t('contactH')}</h2><p className="lead">{t('contactP')}</p><div className="direct"><a href="tel:+917510284080"><img src="/assets/icons/phone.svg" alt=""/><span><small>{t('call')}</small><b>+91 75102 84080</b></span></a><a href={wa} target="_blank" rel="noopener noreferrer"><img src="/assets/icons/whatsapp.svg" alt=""/><span><small>{t('chat')}</small><b>WhatsApp</b></span></a></div><div className="location"><h3>{t('location')}</h3><div className="branch"><b>{t('branchOne')}</b><p>{t('address')}</p></div><div className="branch"><b>{t('branchTwo')}</b><p>{t('addressTwo')}</p></div><p className="registered-email">{t('emailLabel')}: <a href="mailto:brainwiztalks@gmail.com">brainwiztalks@gmail.com</a></p></div></div>
 <form ref={form} className="form" onSubmit={submit}><h3>{t('formH')}</h3>{!api&&<p className="notice">{t('off')}</p>}<label>{T.name[lang]}<input name="name" required maxLength={80} autoComplete="name"/></label><fieldset><legend>{t('contactMethod')}</legend><label className="radio"><input type="radio" checked={method==='mobile'} onChange={()=>{setMethod('mobile');setContact('')}} name="method"/>{T.mob[lang]}</label><label className="radio"><input type="radio" checked={method==='email'} onChange={()=>{setMethod('email');setContact('')}} name="method"/>{T.mail[lang]}</label></fieldset><label>{T[method==='mobile'?'mob':'mail'][lang]}<input type={method==='mobile'?'tel':'email'} value={contact} onChange={e=>setContact(e.target.value)} autoComplete={method==='mobile'?'tel':'email'} required maxLength={120}/></label><label>{T.svc[lang]}<select required value={selected} onChange={e=>setSelected(e.target.value)}><option value="">{t('choose')}</option><option value="Not sure yet">{t('unsure')}</option>{S.map(s=><option value={s[0]} key={s[0]}>{s[lang]}</option>)}</select></label><label>{T.time[lang]}<select name="time" defaultValue=""><option value="">{t('anytime')}</option>{T.times[0].map((x,i)=><option key={x} value={x}>{T.times[lang][i]}</option>)}</select></label><label className="consent"><input name="consent" type="checkbox" required/><span>{T.consent[lang]} <a href="#privacy" onClick={()=>document.getElementById('privacy').open=true}>{T.pt[lang]}</a></span></label><input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true"/><button type="submit" disabled={busy||!api} className="btn">{busy?T.wait[lang]:T.send[lang]}</button><p role="status" aria-live="polite" className="status">{status?t(status):''}</p></form></div></section>
 </main><footer><div className="wrap"><div className="footer-top"><div><a className="brand" href="#home"><img src="/assets/logo-0.webp" alt=""/><span><b>Brainwiz</b><small>Psychological Counselling Center</small></span></a><p>{T.brand[lang]}</p></div><div className="socials">{social.filter(x=>x[1]).map(([i,url,label])=><a key={i} href={url} title={label} aria-label={label} target={url.startsWith('https')?'_blank':undefined} rel="noopener noreferrer"><img className={i==='whatsapp'||i==='phone'?'footer-contact-icon':undefined} src={socialIcons[i]} alt=""/></a>)}</div></div><details id="privacy"><summary>{t('privacy')}</summary><p>{t('privacyText')}</p></details><p className="emergency">{t('emergency')}</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Brainwiz Psychological Counselling Center</span><a href="#home">{lang?'മുകളിലേക്ക്':'Back to top'} ↑</a></div></div></footer>
 </>
}
createRoot(document.getElementById('root')).render(<App/>);
