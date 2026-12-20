import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useInView, useScroll, animate } from 'framer-motion';
import { FiFacebook, FiInstagram, FiYoutube, FiGlobe, FiMail, FiDownload, FiArrowUpRight, FiArrowLeft, FiCheck, FiLink } from 'react-icons/fi';
import { FaPinterestP } from 'react-icons/fa';
import CLIENT_IMAGES from './clientWorkImages';

/* ═══ v3 CINEMATIC — dark film, gold light ═══ */
const GOLD='#f6c26b', PINK='#ff4ecd', CYAN='#4cd7f6';
const EASE=[0.16,1,0.3,1];
const css=`
@keyframes v3marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes v3spin{to{transform:rotate(360deg)}}
@keyframes v3float{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-16px) rotate(2deg)}}
@keyframes v3aurora{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(60px,-40px) scale(1.15)}}
@keyframes v3grain{0%,100%{transform:translate(0,0)}20%{transform:translate(-4%,3%)}40%{transform:translate(3%,-4%)}60%{transform:translate(-3%,-2%)}80%{transform:translate(4%,2%)}}
.v3-outline{-webkit-text-stroke:2px rgba(246,194,107,.75);color:transparent}
.v3-outline-w{-webkit-text-stroke:1.5px rgba(255,255,255,.35);color:transparent}
.v3-gold{background:linear-gradient(100deg,#8a5a12,#f6c26b 35%,#fff3d6 50%,#f6c26b 65%,#8a5a12);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:v3shine 4s linear infinite}
@keyframes v3shine{to{background-position:-200% 0}}
.v3-card{transition:transform .6s cubic-bezier(.16,1,.3,1),box-shadow .6s}
.v3-card:hover{transform:translateY(-10px) rotate(-1deg);box-shadow:0 30px 80px -20px rgba(246,194,107,.35)}
.v3-hide-scroll::-webkit-scrollbar{display:none}.v3-hide-scroll{scrollbar-width:none}
`;

const VENTURES = [
  {
    id: 'toolverse',
    tag: 'AI TOOLS PLATFORM',
    name: 'ToolVerse',
    accent: '#b7ff4e',
    monogram: 'TV',
    logo: '/creator/logos/toolverse-logo.png',
    desc: 'A privacy-first AI toolkit — 57+ tools across 8 studios, 100% in-browser. Published as an npm package with 254 React components, live on Vercel, and fed by a fully automated 90-day content engine.',
    metrics: ['57+ AI tools', '8 studios', '254 npm components', '90-day auto engine'],
    profile: {
      platform: 'IG',
      handle: '@toolverse.offiicial',
      name: 'ToolVerse',
      bio: 'Discover AI tools that just work · Create · Edit · Grow',
      stat: 'daily posting',
      ring: 'linear-gradient(45deg, #b7ff4e, #4cd7f6)',
    },
    links: [
      { icon: FiGlobe, label: 'toolverse-official.vercel.app', href: 'https://toolverse-official.vercel.app/' },
      { icon: FiInstagram, label: '@toolverse.offiicial', href: 'https://www.instagram.com/toolverse.offiicial/' },
      { icon: FiFacebook, label: 'Facebook Page', href: 'https://www.facebook.com/profile.php?id=61594449973267' },
    ],
  },
  {
    id: 'aurelian',
    tag: 'AI FINE ART BRAND',
    name: 'Aurelian Canvas',
    accent: '#f6c26b',
    monogram: 'AC',
    logo: '/creator/logos/aurelian-logo.png',
    desc: 'Museum-grade 16K AI masterpieces — "Engineered for the Elite. Curated for the Visionary." A luxury digital-art label with its own gallery identity, growing across Instagram and Pinterest.',
    metrics: ['16K ultra-res art', 'luxury positioning', 'IG + Pinterest', 'Linktree funnel'],
    profile: {
      platform: 'IG',
      handle: '@aureliancanvas',
      name: 'Aurelian Canvas · 16K Digital Art',
      bio: 'Engineered for the Elite. Curated for the Visionary.',
      stat: '16K gallery',
      ring: 'conic-gradient(#f6c26b, #ff4ecd, #f6c26b)',
    },
    links: [
      { icon: FiInstagram, label: '@aureliancanvas', href: 'https://www.instagram.com/aureliancanvas/' },
      { icon: FaPinterestP, label: 'Pinterest · AurelianCanvas', href: 'https://in.pinterest.com/AurelianCanvas/' },
      { icon: FiLink, label: 'linktr.ee/aureliancanvas', href: 'https://linktr.ee/aureliancanvas' },
    ],
  },
  {
    id: 'pipsio',
    tag: '3D KIDS ANIMATION',
    name: 'Pipsio Kids',
    accent: '#4cd7f6',
    monogram: 'PK',
    logo: '/creator/logos/pipsio-logo.png',
    desc: 'A 3D nursery-rhymes universe with original characters — Roary, Mimi, Gola & Pip. Weekly songs and stories produced end-to-end with an AI pipeline: script to final render.',
    metrics: ['original characters', '3D AI pipeline', 'weekly uploads', 'YouTube + IG + FB'],
    profile: {
      platform: 'YT',
      handle: '@pipsiokidsofficial',
      name: 'Pipsio Kids',
      bio: 'Fun 3D nursery rhymes & kids songs · Roary · Mimi · Gola · Pip',
      stat: '16 videos',
      ring: 'linear-gradient(45deg, #ff4e4e, #4cd7f6)',
    },
    links: [
      { icon: FiYoutube, label: '@pipsiokidsofficial', href: 'https://www.youtube.com/@pipsiokidsofficial' },
      { icon: FiInstagram, label: '@pipsiokids', href: 'https://www.instagram.com/pipsiokids/' },
      { icon: FiFacebook, label: 'Facebook Page', href: 'https://www.facebook.com/profile.php?id=61596286498251' },
    ],
  },
];


const STATS=[{n:3,s:'',l:'brands built & running'},{n:57,s:'+',l:'AI tools shipped'},{n:14,s:'',l:'client pieces — press play'},{n:90,s:'',l:'days hands-free content'}];
const SERVICES=[
 {t:'AI Video Creation',d:'Reels that stop thumbs. Concept → storyboard → AI render → captions → publish-ready.',items:['AI reels & promo videos','3D animation, original characters','Motion graphics & typography','Voice, music & sound design']},
 {t:'Social Media Management',d:'Accounts run like systems — calendars, engines, prime-time clocks, zero missed posts.',items:['IG · FB · YT · Pinterest · LinkedIn','Automated posting pipelines','Hooks, captions & hashtags','Growth reports that mean something']},
 {t:'Content & Design',d:'Thumbnails, carousels and brand kits engineered to be clicked, saved and shared.',items:['Thumbnails that get clicks','Carousels & story sets','Brand kits & visual identity','30–90 day content calendars']}];

const Counter=({to,s=''})=>{const r=useRef(null);const v=useInView(r,{once:true});const [n,setN]=useState(0);
 useEffect(()=>{if(!v)return;const c=animate(0,to,{duration:1.8,ease:EASE,onUpdate:x=>setN(Math.round(x))});return()=>c.stop();},[v,to]);
 return <span ref={r}>{n}{s}</span>;};

const Magnetic=({children})=>{const r=useRef(null);const x=useSpring(useMotionValue(0),{stiffness:200,damping:16});const y=useSpring(useMotionValue(0),{stiffness:200,damping:16});
 return <motion.div ref={r} style={{x,y,display:'inline-block'}} onMouseMove={e=>{const b=r.current.getBoundingClientRect();x.set((e.clientX-b.left-b.width/2)*.35);y.set((e.clientY-b.top-b.height/2)*.35);}} onMouseLeave={()=>{x.set(0);y.set(0);}}>{children}</motion.div>;};

const Reveal=({children,delay=0})=>(
 <motion.div initial={{opacity:0,y:44}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-70px'}} transition={{duration:.9,delay,ease:EASE}}>{children}</motion.div>);

const Head=({num,kicker,title})=>(
 <div className="relative mb-14">
  <span aria-hidden className="v3-outline-w absolute -top-14 -left-3 font-display font-extrabold leading-none select-none pointer-events-none" style={{fontSize:'clamp(6rem,16vw,12rem)',opacity:.5}}>{num}</span>
  <Reveal><p className="font-mono text-[10px] tracking-[0.4em] mb-4" style={{color:GOLD}}>— {kicker}</p>
  <h2 className="font-display font-extrabold tracking-tight leading-[0.95]" style={{fontSize:'clamp(2.6rem,7vw,5rem)'}}>{title}</h2></Reveal>
 </div>);

const CursorGlow=()=>{const x=useSpring(useMotionValue(-400),{stiffness:60,damping:20});const y=useSpring(useMotionValue(-400),{stiffness:60,damping:20});
 useEffect(()=>{const f=e=>{x.set(e.clientX-260);y.set(e.clientY-260);};window.addEventListener('mousemove',f);return()=>window.removeEventListener('mousemove',f);},[x,y]);
 return <motion.div aria-hidden className="fixed top-0 left-0 z-[1] pointer-events-none rounded-full hidden md:block" style={{x,y,width:520,height:520,background:'radial-gradient(circle,rgba(246,194,107,.09),transparent 65%)'}}/>;};

const Progress=()=>{const {scrollYProgress}=useScroll();const sx=useSpring(scrollYProgress,{stiffness:120,damping:24});
 return <motion.div className="fixed top-0 left-0 right-0 h-[3px] z-[80] origin-left" style={{scaleX:sx,background:`linear-gradient(90deg,${PINK},${GOLD},${CYAN})`}}/>;};

const WORK = [
  { id:'eventhub-snowglobe', brand:'Event Hub', type:'Reel', title:'Snow Globe — Merryland Christmas Carnival', img:'eventhub-snowglobe.jpg', video:'eventhub-snowglobe', href:'https://www.instagram.com/eventt_huubbb/', accent:'#ff4ecd' },
  { id:'eventhub-cardinal', brand:'Event Hub', type:'Reel', title:'Cardinal Carnival — promo reel', img:'eventhub-cardinal.jpg', video:'eventhub-cardinal', href:'https://www.instagram.com/eventt_huubbb/', accent:'#ff4ecd' },
  { id:'eventhub-pinkcat', brand:'Event Hub', type:'Reel', title:'Pink Cat — teaser reel', img:'eventhub-pinkcat.jpg', video:'eventhub-pinkcat', href:'https://www.instagram.com/eventt_huubbb/', accent:'#ff4ecd' },
  { id:'eventhub-song', brand:'Event Hub', type:'Reel', title:'Song lip-sync — carnival reel', img:'eventhub-song.jpg', video:'eventhub-song', href:'https://www.instagram.com/eventt_huubbb/', accent:'#ff4ecd' },
  { id:'eventhub-thumb1', brand:'Event Hub', type:'Thumbnail', title:'Merryland Carnival — thumbnail design', img:'eventhub-thumb1.jpg', href:'https://www.instagram.com/eventt_huubbb/', accent:'#ff4ecd' },
  { id:'eventhub-thumb2', brand:'Event Hub', type:'Thumbnail', title:'Merryland Carnival — thumbnail design 2', img:'eventhub-thumb2.jpg', href:'https://www.instagram.com/eventt_huubbb/', accent:'#ff4ecd' },
  { id:'finkibaat-reel', brand:'FinkiBaat', type:'Reel', title:'Hindi finance reel — captions + rule cards', img:'finkibaat-reel.jpg', video:'finkibaat-reel', href:'https://www.instagram.com/finkibaat_/', accent:'#4cd7f6' },
  { id:'finmind-reel', brand:'FinMind', type:'Reel', title:'FinMind SME IPO — reel', img:'finmind-reel.jpg', video:'finmind-reel', href:'https://www.instagram.com/finmindsmeipo/', accent:'#b7ff4e' },
  { id:'finmind-thumb', brand:'FinMind', type:'Thumbnail', title:'Growth Retreat — thumbnail design', img:'finmind-thumb.jpg', href:'https://www.instagram.com/finmindsmeipo/', accent:'#b7ff4e' },
  { id:'robus-reel', brand:'Robus India', type:'Reel', title:'Robus India — AI edited reel', img:'robus-reel.jpg', video:'robus-reel', href:'https://www.instagram.com/robusindia', accent:'#f6c26b' },
  { id:'trail-reel', brand:'Trail-A-Thon', type:'Reel', title:'Trail-A-Thon 2027 — launch reel', img:'trail-reel.jpg', video:'trail-reel', href:'https://www.instagram.com/trailathon', accent:'#ff8a4e' },
  { id:'trail-reel2', brand:'Trail-A-Thon', type:'Reel', title:'Trail-A-Thon 2027 — updated reel', img:'trail-reel2.jpg', video:'trail-reel2', href:'https://www.instagram.com/trailathon', accent:'#ff8a4e' },
  { id:'trail-carousel', brand:'Trail-A-Thon', type:'Carousel', title:'Trail-A-Thon — 6-slide carousel (V15 Final)', img:'trail-c1.jpg', slides:['trail-c1.jpg','trail-c2.jpg','trail-c3.jpg','trail-c4.jpg','trail-c5.jpg','trail-c6.jpg'], href:'https://www.instagram.com/trailathon', accent:'#ff8a4e' },
  { id:'chatspark-reel', brand:'ChatSpark', type:'Reel', title:'ChatSpark — AI video editor assignment reel', img:'chatspark-reel.jpg', video:'chatspark-reel', href:'https://www.instagram.com/', accent:'#a78bfa' },
];
const WORK_BRANDS = ['All Work','Event Hub','FinkiBaat','FinMind','Robus India','Trail-A-Thon','ChatSpark'];
const WORK_TYPES = ['All','Reel','Carousel','Thumbnail'];
const TYPE_STYLE = { Reel:['▶ REEL','#ff4ecd'], Carousel:['▦ CAROUSEL','#4cd7f6'], Thumbnail:['◈ THUMBNAIL','#f6c26b'] };


const WorkLightbox = ({ item, onClose }) => {
  const [src, setSrc] = useState(null);
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    let live = true;
    if (item?.video) {
      import(`./videos/${item.video}.js`).then((m) => { if (live) setSrc(m.default); }).catch(() => {});
    }
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => { live = false; window.removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [item, onClose]);
  if (!item) return null;
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[90] bg-black/92 backdrop-blur-xl flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{scale:0.92,y:24}} animate={{scale:1,y:0}} exit={{scale:0.95,y:12}} transition={{duration:0.45,ease:EASE}}
        className="relative w-full max-w-[420px]" onClick={(e)=>e.stopPropagation()}>
        <div className="absolute -inset-4 rounded-[2rem] blur-3xl opacity-30 pointer-events-none" style={{background:item.accent}} />
        <div className="relative rounded-[1.6rem] overflow-hidden border border-white/15 bg-black shadow-2xl">
          {item.video ? (
            src ? <video src={src} poster={CLIENT_IMAGES[item.img]} controls autoPlay playsInline className="w-full aspect-[9/16] object-cover bg-black" />
            : <div className="relative"><img src={CLIENT_IMAGES[item.img]} alt={item.title} className="w-full aspect-[9/16] object-cover opacity-70" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white"><span className="w-14 h-14 rounded-full border-2 border-white/30 border-t-white animate-spin" /><span className="font-mono text-[10px] tracking-[0.3em]">LOADING REEL…</span></div></div>
          ) : item.slides ? (
            <div className="relative">
              <img src={CLIENT_IMAGES[item.slides[slide]]} alt={`${item.title} slide ${slide+1}`} className="w-full aspect-[4/5] object-cover" />
              <button aria-label="Previous slide" onClick={()=>setSlide((slide-1+item.slides.length)%item.slides.length)} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur text-white text-lg hover:bg-black/85">‹</button>
              <button aria-label="Next slide" onClick={()=>setSlide((slide+1)%item.slides.length)} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur text-white text-lg hover:bg-black/85">›</button>
              <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5">{item.slides.map((s,i)=>(<span key={s} className={`h-1.5 rounded-full transition-all ${i===slide?'w-6 bg-white':'w-1.5 bg-white/40'}`} />))}</div>
            </div>
          ) : <img src={CLIENT_IMAGES[item.img]} alt={item.title} className="w-full aspect-[4/5] object-cover" />}
        </div>
        <div className="relative mt-4 flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[9px] tracking-[0.3em]" style={{color:item.accent}}>{item.brand.toUpperCase()} · {item.type.toUpperCase()}{item.slides?` · ${slide+1}/${item.slides.length}`:''}</p>
            <h4 className="font-display font-bold text-white text-lg leading-snug mt-1">{item.title}</h4>
          </div>
          <a href={item.href} target="_blank" rel="noreferrer" className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-white/80 border border-white/25 rounded-lg px-3 py-2 hover:bg-white/10"><FiInstagram size={12}/> VIEW</a>
        </div>
        <button aria-label="Close" onClick={onClose} className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-white text-black font-bold shadow-xl hover:rotate-90 transition-transform duration-300">✕</button>
      </motion.div>
    </motion.div>
  );
};



const Hero=({onPlay})=>{
 const {scrollY}=useScroll();const py=useTransform(scrollY,[0,700],[0,140]);const oy=useTransform(scrollY,[0,700],[0,-90]);
 const words=['I','BUILD','BRANDS','THAT','BLOW','UP.'];
 return (
 <section className="relative min-h-screen overflow-hidden flex flex-col justify-center pt-28 pb-10">
  <div aria-hidden className="absolute inset-0 pointer-events-none">
   <div className="absolute rounded-full" style={{width:700,height:700,top:-260,right:-160,background:'radial-gradient(circle,rgba(246,194,107,.20),transparent 65%)',filter:'blur(40px)',animation:'v3aurora 11s ease-in-out infinite'}}/>
   <div className="absolute rounded-full" style={{width:620,height:620,bottom:-280,left:-180,background:'radial-gradient(circle,rgba(255,78,205,.14),transparent 65%)',filter:'blur(40px)',animation:'v3aurora 13s ease-in-out infinite reverse'}}/>
   <motion.div style={{y:oy}} className="v3-outline absolute whitespace-nowrap font-display font-extrabold select-none" >
     <span style={{fontSize:'clamp(7rem,22vw,20rem)',opacity:.16,display:'block',lineHeight:.85}}>IMRAN AHMAD</span></motion.div>
  </div>
  <div className="relative max-w-[1240px] mx-auto px-5 md:px-8 w-full grid lg:grid-cols-[1.15fr_.85fr] gap-14 items-center">
   <div>
    <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.15}} className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] border rounded-full px-4 py-2 mb-8" style={{borderColor:'rgba(246,194,107,.4)',color:GOLD}}>
     <span className="w-2 h-2 rounded-full animate-pulse" style={{background:GOLD}}/> AI VIDEO EDITOR @ VBF STUDIOS · OPEN FOR HIRE</motion.div>
    <h1 className="font-display font-extrabold leading-[0.88] tracking-tight" style={{fontSize:'clamp(3.4rem,9vw,7.5rem)'}}>
     {words.map((w,i)=>(<span key={i} className="inline-block overflow-hidden pb-2 -mb-2 mr-[0.22em]">
       <motion.span className={`inline-block ${['BRANDS','UP.'].includes(w)?'v3-gold':''}`} initial={{y:'115%',rotate:5}} animate={{y:0,rotate:0}} transition={{delay:.25+i*.11,duration:.95,ease:EASE}}>{w}</motion.span></span>))}
    </h1>
    <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.05}} className="mt-7 max-w-[560px] text-[16px] leading-relaxed" style={{color:'rgba(255,255,255,.68)'}}>
     I'm <b className="text-white">Imran Ahmad</b> — developer-turned-creator. I don't just post content, I build
     <b className="text-white"> machines that grow brands</b>: AI reels, carousels, thumbnails and automation engines
     shipping for real client brands, every single day.</motion.p>
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.2}} className="mt-10 flex flex-wrap gap-4 items-center">
     <Magnetic><a href="mailto:imranaha310@gmail.com?subject=Hiring%20—%20AI%20Video%20/%20Content%20/%20Social%20Media" className="inline-flex items-center gap-2 font-bold text-sm px-8 py-4 rounded-full text-black" style={{background:`linear-gradient(100deg,${GOLD},#ffe2ae)`,boxShadow:'0 18px 50px -12px rgba(246,194,107,.65)'}}>Hire Me <FiArrowUpRight/></a></Magnetic>
     <Magnetic><button onClick={()=>onPlay(WORK[0])} className="inline-flex items-center gap-3 font-semibold text-sm px-7 py-4 rounded-full border text-white" style={{borderColor:'rgba(255,255,255,.3)',backdropFilter:'blur(8px)'}}><span className="w-8 h-8 rounded-full flex items-center justify-center text-black text-xs" style={{background:PINK}}>▶</span> Watch my work</button></Magnetic>
     <Link to="/" className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em]" style={{color:'rgba(255,255,255,.55)'}}><FiArrowLeft/> DEV MODE</Link>
    </motion.div>
   </div>
   <motion.div style={{y:py}} className="relative mx-auto w-full max-w-[420px]">
    <motion.div initial={{opacity:0,scale:.92,rotate:4}} animate={{opacity:1,scale:1,rotate:0}} transition={{delay:.7,duration:1.1,ease:EASE}} className="relative">
     <div aria-hidden className="absolute -inset-5 rounded-[2.4rem]" style={{background:`linear-gradient(140deg,${GOLD}55,${PINK}33,${CYAN}44)`,filter:'blur(28px)'}}/>
     <img src="/creator/work/hero-studio.jpg" alt="Imran's creator studio" className="relative w-full rounded-[2rem] border object-cover" style={{borderColor:'rgba(255,255,255,.18)'}}/>
     <div className="absolute -left-5 top-8 px-4 py-3 rounded-2xl border text-white" style={{background:'rgba(0,0,0,.62)',backdropFilter:'blur(12px)',borderColor:'rgba(255,255,255,.16)',animation:'v3float 6s ease-in-out infinite'}}>
       <div className="font-display font-extrabold text-2xl" style={{color:GOLD}}>14</div><div className="font-mono text-[8px] tracking-[0.25em]">CLIENT PIECES LIVE</div></div>
     <div className="absolute -right-4 bottom-10 px-4 py-3 rounded-2xl border text-white" style={{background:'rgba(0,0,0,.62)',backdropFilter:'blur(12px)',borderColor:'rgba(255,255,255,.16)',animation:'v3float 7s ease-in-out infinite reverse'}}>
       <div className="font-display font-extrabold text-2xl" style={{color:PINK}}>3</div><div className="font-mono text-[8px] tracking-[0.25em]">BRANDS FROM ZERO</div></div>
     <svg viewBox="0 0 120 120" className="absolute -top-9 -right-7 w-24 h-24" style={{animation:'v3spin 14s linear infinite'}} aria-hidden>
       <defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs>
       <text fill={GOLD} fontSize="10.5" letterSpacing="3.5" fontFamily="monospace"><textPath href="#circ">PRESS PLAY • REAL WORK • PRESS PLAY •</textPath></text>
       <text x="60" y="66" textAnchor="middle" fill="#fff" fontSize="18">▶</text></svg>
    </motion.div>
   </motion.div>
  </div>
 </section>);};

const Marquee=({items,big=false,reverse=false})=>(
 <div className="relative overflow-hidden py-6 border-y" style={{borderColor:'rgba(255,255,255,.09)',background:big?'rgba(246,194,107,.05)':'transparent'}}>
  <div className="flex whitespace-nowrap" style={{animation:`v3marquee ${big?26:34}s linear infinite ${reverse?'reverse':''}`,width:'max-content'}}>
   {[0,1].map(k=>(<span key={k} className="flex items-center">{items.map((t,i)=>(
     <span key={i} className="flex items-center"><span className={`font-display font-extrabold tracking-tight px-6 ${i%2?'v3-outline-w':''}`} style={{fontSize:big?'clamp(2.2rem,5.5vw,4.2rem)':'clamp(1.4rem,3vw,2.2rem)',color:i%2?'transparent':GOLD}}>{t}</span>
     <span className="w-2.5 h-2.5 rotate-45 shrink-0" style={{background:i%2?PINK:GOLD}}/></span>))}</span>))}
  </div></div>);

const Filmstrip=({onPlay})=>(
 <section className="relative py-16 overflow-hidden">
  <div className="max-w-[1240px] mx-auto px-5 md:px-8 flex items-end justify-between mb-8">
   <Reveal><p className="font-mono text-[10px] tracking-[0.4em]" style={{color:PINK}}>— THE FILMSTRIP</p>
   <h2 className="font-display font-extrabold tracking-tight" style={{fontSize:'clamp(2rem,5vw,3.4rem)'}}>Scroll. <span className="v3-gold">Tap. It plays.</span></h2></Reveal>
   <span className="font-mono text-[10px] tracking-[0.25em] hidden sm:block" style={{color:'rgba(255,255,255,.45)'}}>DRAG / SCROLL →</span></div>
  <div className="flex gap-5 overflow-x-auto px-5 md:px-[max(2rem,calc((100vw-1240px)/2+2rem))] pb-4 v3-hide-scroll" style={{scrollSnapType:'x mandatory'}}>
   {WORK.filter(w=>w.video).map((w,i)=>(
    <motion.button key={w.id} onClick={()=>onPlay(w)} initial={{opacity:0,y:36,rotate:i%2?2:-2}} whileInView={{opacity:1,y:0,rotate:i%2?1.2:-1.2}} viewport={{once:true}} transition={{delay:i*.06,duration:.8,ease:EASE}}
     className="v3-card group relative shrink-0 w-[220px] sm:w-[260px] text-left rounded-[1.5rem] overflow-hidden border" style={{scrollSnapAlign:'start',borderColor:'rgba(255,255,255,.14)'}} aria-label={`Play ${w.title}`}>
     <img src={CLIENT_IMAGES[w.img]} alt={w.title} loading="lazy" className="w-full aspect-[9/16] object-cover transition-transform duration-700 group-hover:scale-110"/>
     <span className="absolute inset-0" style={{background:'linear-gradient(to top,rgba(0,0,0,.9),transparent 55%)'}}/>
     <span className="absolute top-3 left-3 font-mono text-[8px] font-bold tracking-[0.2em] px-2.5 py-1.5 rounded-full text-black" style={{background:w.accent}}>▶ REEL</span>
     <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center text-white text-xl border transition-all duration-500 group-hover:scale-125" style={{background:'rgba(255,255,255,.14)',backdropFilter:'blur(10px)',borderColor:'rgba(255,255,255,.4)'}}>▶</span>
     <span className="absolute inset-x-0 bottom-0 p-4"><span className="block font-mono text-[8px] tracking-[0.28em]" style={{color:w.accent}}>{w.brand.toUpperCase()}</span>
     <span className="block font-display font-bold text-white text-[15px] leading-snug mt-1">{w.title}</span></span>
    </motion.button>))}
  </div></section>);

const Stats=()=>(
 <section className="relative py-14"><div className="max-w-[1240px] mx-auto px-5 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
  {STATS.map((s,i)=>(<Reveal key={s.l} delay={i*.08}><div className="v3-card relative rounded-3xl border p-7 overflow-hidden" style={{borderColor:'rgba(255,255,255,.1)',background:'linear-gradient(160deg,rgba(255,255,255,.05),rgba(255,255,255,.01))'}}>
   <div className="absolute top-0 left-0 right-0 h-[2px]" style={{background:`linear-gradient(90deg,transparent,${[GOLD,PINK,CYAN,'#b7ff4e'][i]},transparent)`}}/>
   <div className="font-display font-extrabold leading-none v3-gold" style={{fontSize:'clamp(2.8rem,6vw,4.4rem)'}}><Counter to={s.n} s={s.s}/></div>
   <div className="font-mono text-[9px] tracking-[0.22em] mt-3 uppercase" style={{color:'rgba(255,255,255,.55)'}}>{s.l}</div></div></Reveal>))}
 </div></section>);

const Brands=()=>{
 const [open,setOpen]=useState('toolverse');
 return (<section id="ventures" className="relative py-24 sm:py-32">
  <div className="max-w-[1240px] mx-auto px-5 md:px-8">
   <Head num="01" kicker="PROOF OF WORK" title={<>Three brands,<br/><span className="v3-gold">built from zero.</span></>}/>
   <div className="flex flex-wrap gap-3 mb-8" role="tablist" aria-label="Three brands">
    {VENTURES.map(v=>(<button key={v.id} role="tab" aria-selected={open===v.id} onClick={()=>setOpen(open===v.id?null:v.id)}
      className="font-mono text-[11px] tracking-[0.18em] px-6 py-3.5 rounded-full border transition-all duration-300"
      style={open===v.id?{background:v.accent,color:'#000',fontWeight:800,borderColor:v.accent,boxShadow:`0 14px 44px -10px ${v.accent}`}:{color:'rgba(255,255,255,.65)',borderColor:'rgba(255,255,255,.18)'}}>
      {v.name.toUpperCase()} {open===v.id?'−':'+'}</button>))}</div>
   <AnimatePresence mode="wait">{VENTURES.filter(v=>v.id===open).map(v=>(
    <motion.div key={v.id} initial={{opacity:0,y:34,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-18}} transition={{duration:.55,ease:EASE}}
     className="relative rounded-[2rem] border p-8 sm:p-12 overflow-hidden" style={{borderColor:`${v.accent}55`,background:`radial-gradient(700px 380px at 85% 0%,${v.accent}22,transparent 60%),rgba(255,255,255,.03)`}}>
     <span aria-hidden className="v3-outline absolute -right-3 -top-8 font-display font-extrabold select-none pointer-events-none" style={{fontSize:'clamp(5rem,13vw,10rem)',opacity:.35}}>{v.monogram}</span>
     <div className="relative grid md:grid-cols-[auto_1fr] gap-8 items-start">
      <img src={v.logo} alt={`${v.name} logo`} className="w-24 h-24 rounded-3xl object-contain p-3 border" style={{background:'rgba(0,0,0,.5)',borderColor:'rgba(255,255,255,.16)'}}/>
      <div><p className="font-mono text-[9px] tracking-[0.35em]" style={{color:v.accent}}>{v.tag}</p>
       <h3 className="font-display font-extrabold tracking-tight mt-2" style={{fontSize:'clamp(2.2rem,5.5vw,3.8rem)'}}>{v.name}</h3>
       <p className="mt-4 max-w-[640px] leading-relaxed" style={{color:'rgba(255,255,255,.68)'}}>{v.desc}</p>
       <div className="flex flex-wrap gap-2 mt-6">{v.metrics.map(m=>(<span key={m} className="font-mono text-[10px] px-3 py-2 rounded-full border" style={{borderColor:'rgba(255,255,255,.16)',color:'rgba(255,255,255,.75)'}}>{m}</span>))}</div>
       <div className="flex flex-wrap gap-x-7 gap-y-3 mt-7">{v.links.map(l=>(
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-[11px] hover:underline" style={{color:v.accent}}><l.icon size={14}/>{l.label}<FiArrowUpRight size={11}/></a>))}</div>
      </div></div>
    </motion.div>))}</AnimatePresence>
   {!open&&<p style={{color:'rgba(255,255,255,.55)'}}>Tap a brand tab to open it.</p>}
  </div></section>);};

const Experience=()=>(
 <section id="experience" className="relative py-24 sm:py-32 border-t" style={{borderColor:'rgba(255,255,255,.08)'}}>
  <div className="max-w-[1240px] mx-auto px-5 md:px-8">
   <Head num="02" kicker="EXPERIENCE · TIMELINE" title={<>Currently editing<br/><span className="v3-gold">for real clients.</span></>}/>
   <div className="relative pl-8 sm:pl-14">
    <motion.div initial={{scaleY:0}} whileInView={{scaleY:1}} viewport={{once:true}} transition={{duration:1.4,ease:EASE}} className="absolute left-[7px] sm:left-[13px] top-2 bottom-2 w-[3px] origin-top rounded-full" style={{background:`linear-gradient(${PINK},${GOLD},${CYAN})`}}/>
    {[
     {d:'9 DEC 2026 — PRESENT',t:'AI Video Editor · VBF Studios',href:'https://vbfstudios.com/',c:GOLD,body:'AI reels, promo videos, thumbnails, carousels and social content for client brands — concept and storyboard to final render, captions and publish-ready files.',chips:['Event Hub','FinkiBaat','FinMind','Robus India','Trail-A-Thon']},
     {d:'NOV 2026 — PRESENT',t:'Founder · ToolVerse / Aurelian Canvas / Pipsio Kids',c:PINK,body:'Three brands built from zero and run daily by automation engines I coded — content calendars, AI pipelines, multi-platform publishing.',chips:['57+ AI tools','16K art label','3D kids universe']},
     {d:'AUG — NOV 2025',t:'AI Full Stack Developer · MyVirtualMate, Melbourne (Remote)',c:CYAN,body:'Built and shipped web products with AI-assisted development, plus social media content for client projects.',chips:['Remote · Australia','Lovable · Cursor · n8n']},
    ].map((j,i)=>(
     <Reveal key={j.t} delay={i*.1}><div className="relative pb-12 last:pb-0">
      <span className="absolute -left-8 sm:-left-14 top-2 w-[17px] h-[17px] sm:w-[29px] sm:h-[29px] rounded-full border-4" style={{background:j.c,borderColor:'#05060a',boxShadow:`0 0 26px ${j.c}`}}/>
      <p className="font-mono text-[10px] tracking-[0.32em]" style={{color:j.c}}>{j.d}</p>
      <h3 className="font-display font-extrabold tracking-tight mt-2" style={{fontSize:'clamp(1.7rem,4vw,2.7rem)'}}>
       {j.href?<a href={j.href} target="_blank" rel="noreferrer" className="hover:underline">{j.t} <FiArrowUpRight className="inline" size={22}/></a>:j.t}</h3>
      <p className="mt-3 max-w-[700px] leading-relaxed" style={{color:'rgba(255,255,255,.65)'}}>{j.body}</p>
      <div className="flex flex-wrap gap-2 mt-5">{j.chips.map(c=>(<span key={c} className="font-mono text-[10px] px-3 py-2 rounded-full border" style={{borderColor:'rgba(255,255,255,.16)',color:'rgba(255,255,255,.75)'}}>{c}</span>))}</div>
     </div></Reveal>))}
   </div></div></section>);

const ClientWork=({onPlay})=>{
 const [brand,setBrand]=useState('All Work');const [type,setType]=useState('All');
 const shown=WORK.filter(w=>(brand==='All Work'||w.brand===brand)&&(type==='All'||w.type===type));
 const pill=(active)=>({fontFamily:'monospace',fontSize:10,letterSpacing:'.16em',padding:'10px 18px',borderRadius:999,border:'1px solid',transition:'all .3s',
   ...(active?{background:GOLD,color:'#000',fontWeight:800,borderColor:GOLD,boxShadow:'0 12px 38px -10px rgba(246,194,107,.7)'}:{color:'rgba(255,255,255,.6)',borderColor:'rgba(255,255,255,.18)'})});
 return (<section id="client-work" className="relative py-24 sm:py-32 border-t overflow-hidden" style={{borderColor:'rgba(255,255,255,.08)'}}>
  <div aria-hidden className="absolute rounded-full pointer-events-none" style={{width:640,height:640,top:-220,left:'12%',background:'radial-gradient(circle,rgba(255,78,205,.12),transparent 65%)',filter:'blur(40px)'}}/>
  <div className="relative max-w-[1240px] mx-auto px-5 md:px-8">
   <Head num="03" kicker="CLIENT WORK · PRESS PLAY" title={<>Real work. Real brands.<br/><span className="v3-gold">Press play &amp; watch.</span></>}/>
   <div className="flex flex-wrap gap-2.5 mb-3">{WORK_BRANDS.map(b=>(<button key={b} onClick={()=>setBrand(b)} style={pill(brand===b)}>{b.toUpperCase()}</button>))}</div>
   <div className="flex flex-wrap gap-2.5 mb-12 items-center">{WORK_TYPES.map(t=>(<button key={t} onClick={()=>setType(t)} style={pill(type===t)}>{t==='All'?'ALL FORMATS':`${TYPE_STYLE[t][0]}S`}</button>))}
    <span className="font-mono text-[10px] tracking-[0.25em]" style={{color:'rgba(255,255,255,.45)'}}>{shown.length} PIECES</span></div>
   <motion.div layout className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
    <AnimatePresence mode="popLayout">{shown.map((w,i)=>(
     <motion.button layout key={w.id} initial={{opacity:0,scale:.92,y:26}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:.92}} transition={{duration:.5,delay:(i%8)*.05,ease:EASE}}
      onClick={()=>onPlay(w)} className="v3-card group relative text-left overflow-hidden rounded-[1.6rem] border" style={{borderColor:'rgba(255,255,255,.13)'}} aria-label={`Open ${w.title}`}>
      <img src={CLIENT_IMAGES[w.img]} alt={`${w.brand} — ${w.title}`} loading="lazy" className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110"/>
      <span className="absolute inset-0" style={{background:'linear-gradient(to top,rgba(0,0,0,.92),transparent 55%)'}}/>
      <span className="absolute top-3 left-3 font-mono text-[8.5px] font-bold tracking-[0.2em] px-2.5 py-1.5 rounded-full text-black" style={{background:TYPE_STYLE[w.type][1]}}>{TYPE_STYLE[w.type][0]}</span>
      {w.video&&<span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center text-white text-xl border transition-all duration-500 group-hover:scale-125" style={{background:'rgba(255,255,255,.14)',backdropFilter:'blur(10px)',borderColor:'rgba(255,255,255,.4)'}}>▶</span>}
      {w.slides&&<span className="absolute top-3 right-3 font-mono text-[9px] px-2 py-1 rounded-md text-white" style={{background:'rgba(0,0,0,.65)'}}>1/{w.slides.length}</span>}
      <span className="absolute inset-x-0 bottom-0 p-4"><span className="block font-mono text-[8.5px] tracking-[0.28em]" style={{color:w.accent}}>{w.brand.toUpperCase()}</span>
       <span className="block font-display font-bold text-[14px] leading-snug text-white mt-1">{w.title}</span>
       <span className="block font-mono text-[9px] tracking-[0.2em] mt-1.5" style={{color:'rgba(255,255,255,.55)'}}>{w.video?'TAP TO PLAY':w.slides?'TAP TO SWIPE':'TAP TO VIEW'}</span></span>
     </motion.button>))}</AnimatePresence>
   </motion.div>
   {shown.length===0&&<p className="text-center py-12" style={{color:'rgba(255,255,255,.55)'}}>No pieces in this combination yet — try another filter.</p>}
  </div></section>);};

const Services=()=>(
 <section className="relative py-24 sm:py-32 border-t" style={{borderColor:'rgba(255,255,255,.08)'}}>
  <div className="max-w-[1240px] mx-auto px-5 md:px-8">
   <Head num="04" kicker="HIRE ME FOR" title={<>What I can run<br/><span className="v3-gold">for your brand.</span></>}/>
   <div className="grid md:grid-cols-3 gap-5">{SERVICES.map((s,i)=>(
    <Reveal key={s.t} delay={i*.1}><div className="v3-card relative h-full rounded-[1.8rem] border p-8 overflow-hidden" style={{borderColor:'rgba(255,255,255,.11)',background:'linear-gradient(165deg,rgba(255,255,255,.055),rgba(255,255,255,.01))'}}>
     <span aria-hidden className="v3-outline absolute -right-2 -top-6 font-display font-extrabold select-none" style={{fontSize:'6rem',opacity:.4}}>0{i+1}</span>
     <h3 className="relative font-display font-extrabold text-2xl tracking-tight">{s.t}</h3>
     <p className="relative mt-3 text-sm leading-relaxed" style={{color:'rgba(255,255,255,.62)'}}>{s.d}</p>
     <ul className="relative mt-6 flex flex-col gap-2.5">{s.items.map(it=>(
      <li key={it} className="flex gap-2.5 text-[13px]" style={{color:'rgba(255,255,255,.72)'}}><FiCheck className="mt-0.5 shrink-0" style={{color:'#b7ff4e'}}/>{it}</li>))}</ul>
    </div></Reveal>))}</div>
  </div></section>);

const Hire=()=>(
 <section className="relative py-28 sm:py-40 border-t overflow-hidden text-center" style={{borderColor:'rgba(255,255,255,.08)'}}>
  <div aria-hidden className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none" style={{width:820,height:820,background:'radial-gradient(circle,rgba(246,194,107,.16),transparent 62%)',filter:'blur(30px)'}}/>
  <div className="relative max-w-[960px] mx-auto px-5">
   <Reveal><p className="font-mono text-[10px] tracking-[0.45em]" style={{color:GOLD}}>— READY WHEN YOU ARE</p>
   <h2 className="font-display font-extrabold tracking-tight leading-[0.92] mt-6" style={{fontSize:'clamp(2.9rem,8.5vw,6.4rem)'}}>LET'S MAKE YOUR<br/>BRAND <span className="v3-gold">IMPOSSIBLE</span><br/>TO IGNORE.</h2>
   <p className="mt-7 max-w-[540px] mx-auto leading-relaxed" style={{color:'rgba(255,255,255,.65)'}}>AI video, content creation or social media management — tell me what you're building, and I'll show you the engine that runs it.</p>
   <div className="mt-11 flex flex-wrap justify-center gap-4">
    <Magnetic><a href="mailto:imranaha310@gmail.com?subject=Hiring%20—%20AI%20Video%20/%20Content%20/%20Social%20Media" className="inline-flex items-center gap-2.5 font-bold text-sm px-9 py-4.5 rounded-full text-black py-4" style={{background:`linear-gradient(100deg,${GOLD},#ffe2ae)`,boxShadow:'0 22px 60px -14px rgba(246,194,107,.75)'}}><FiMail/> imranaha310@gmail.com</a></Magnetic>
    <Magnetic><a href="/Imran_Ahmad_Creator_Resume.pdf" download="Imran-Ahmad-Creator-Resume.pdf" className="inline-flex items-center gap-2.5 font-semibold text-sm px-8 py-4 rounded-full border text-white" style={{borderColor:'rgba(255,255,255,.3)'}}><FiDownload/> Creator Resume</a></Magnetic>
   </div>
   <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3">
    {[{icon:FiInstagram,label:'AURELIAN CANVAS',href:'https://www.instagram.com/aureliancanvas/'},{icon:FiYoutube,label:'PIPSIO KIDS',href:'https://www.youtube.com/@pipsiokidsofficial'},{icon:FiGlobe,label:'TOOLVERSE',href:'https://toolverse-official.vercel.app/'},{icon:FaPinterestP,label:'PINTEREST',href:'https://in.pinterest.com/AurelianCanvas/'}].map(l=>(
     <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] hover:underline" style={{color:'rgba(255,255,255,.6)'}}><l.icon size={14}/>{l.label}</a>))}
   </div></Reveal>
  </div></section>);

const CreatorMode=()=>{
 const [open,setOpen]=useState(null);
 return (<div className="relative overflow-x-clip" style={{background:'#05060a',color:'#fff'}}>
  <style>{css}</style><Progress/><CursorGlow/>
  <div aria-hidden className="fixed inset-[-50%] z-[2] pointer-events-none opacity-[0.05]" style={{backgroundImage:'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27160%27 height=%27160%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence baseFrequency=%270.9%27 numOctaves=%272%27/%3E%3C/filter%3E%3Crect width=%27160%27 height=%27160%27 filter=%27url(%23n)%27 opacity=%270.6%27/%3E%3C/svg%3E")',animation:'v3grain 9s steps(6) infinite'}}/>
  <Hero onPlay={setOpen}/>
  <Marquee big items={['AI VIDEO','REELS THAT STOP THUMBS','BRAND BUILDING','AUTOMATION ENGINES','3D ANIMATION','CONTENT SYSTEMS']}/>
  <Stats/>
  <Filmstrip onPlay={setOpen}/>
  <Brands/>
  <Marquee reverse items={['EVENT HUB','FINKIBAAT','FINMIND','ROBUS INDIA','TRAIL-A-THON','CHATSPARK','VBF STUDIOS']}/>
  <Experience/>
  <ClientWork onPlay={setOpen}/>
  <Services/>
  <Hire/>
  <AnimatePresence>{open&&<WorkLightbox item={open} onClose={()=>setOpen(null)}/>}</AnimatePresence>
 </div>);};

export default CreatorMode;
