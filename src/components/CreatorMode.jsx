import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useInView, useScroll, animate } from 'framer-motion';
import { FiFacebook, FiInstagram, FiYoutube, FiGlobe, FiMail, FiDownload, FiArrowUpRight, FiArrowLeft, FiCheck, FiLink, FiPlay } from 'react-icons/fi';
import { FaPinterestP } from 'react-icons/fa';
import CLIENT_IMAGES from './clientWorkImages';
import HERO_BG from './heroBg';
import STUDIO_BG from './studioBg';

/* ═══ v5 MOTION GRAPHICS — fixed letters, balanced type ═══ */
/* v4 — cinematic 3D type, fluid light, orange system ═══ */
const GOLD='#f6c26b', ORANGE='#ff6a00', PINK='#ff4ecd', CYAN='#4cd7f6';
const EASE=[0.16,1,0.3,1];
const css=`
@keyframes v4marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes v4spin{to{transform:rotate(360deg)}}
@keyframes v4float{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-14px) rotate(2deg)}}
@keyframes v4grain{0%,100%{transform:translate(0,0)}20%{transform:translate(-4%,3%)}40%{transform:translate(3%,-4%)}60%{transform:translate(-3%,-2%)}80%{transform:translate(4%,2%)}}
@keyframes v4cue{0%{transform:translateY(0);opacity:1}70%{transform:translateY(14px);opacity:0}100%{transform:translateY(0);opacity:0}}
.v4-outline{-webkit-text-stroke:2px rgba(255,106,0,.8);color:transparent}
.v4-outline-w{-webkit-text-stroke:1.5px rgba(255,255,255,.32);color:transparent}
.v4-fire{color:#ff7a1a;text-shadow:0 0 34px rgba(255,106,0,.35)}
.v4-gold{color:#f6c26b;text-shadow:0 0 30px rgba(246,194,107,.3)}
@keyframes v4shine{to{background-position:-200% 0}}
.v4-3d{text-shadow:0 1px 0 rgba(255,106,0,.55),0 2px 0 rgba(255,106,0,.45),0 3px 0 rgba(200,80,0,.4),0 4px 0 rgba(160,60,0,.35),0 6px 0 rgba(120,45,0,.3),0 10px 28px rgba(0,0,0,.75)}
.v4-card{transition:transform .65s cubic-bezier(.16,1,.3,1),box-shadow .65s;transform-style:preserve-3d}
.v4-card:hover{transform:translateY(-10px) rotate(-1deg) scale(1.015);box-shadow:0 34px 90px -22px rgba(255,106,0,.45)}
.v4-hide-scroll::-webkit-scrollbar{display:none}.v4-hide-scroll{scrollbar-width:none}
@media (prefers-reduced-motion:reduce){.v4-fire,.v4-gold{animation:none}}
html{scroll-behavior:smooth}
::selection{background:#ff6a00;color:#fff}
.v5-shine{position:relative;overflow:hidden}
.v5-shine::after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.14) 48%,transparent 62%);transform:translateX(-120%);transition:transform 1s cubic-bezier(.16,1,.3,1);pointer-events:none}
.v5-shine:hover::after{transform:translateX(120%)}
.v5-lift{transition:transform .6s cubic-bezier(.16,1,.3,1),border-color .6s,box-shadow .6s}
.v5-lift:hover{transform:translateY(-8px);border-color:rgba(255,106,0,.55)!important;box-shadow:0 30px 80px -24px rgba(255,106,0,.45)}
@keyframes v5dash{to{stroke-dashoffset:-24}}
`;

const Counter=({to,s=''})=>{const r=useRef(null);const v=useInView(r,{once:true});const [n,setN]=useState(0);
 useEffect(()=>{if(!v)return;const c=animate(0,to,{duration:1.8,ease:EASE,onUpdate:x=>setN(Math.round(x))});return()=>c.stop();},[v,to]);
 return <span ref={r}>{n}{s}</span>;};

const Magnetic=({children})=>{const r=useRef(null);const x=useSpring(useMotionValue(0),{stiffness:180,damping:15});const y=useSpring(useMotionValue(0),{stiffness:180,damping:15});
 return <motion.div ref={r} style={{x,y,display:'inline-block'}} onMouseMove={e=>{const b=r.current.getBoundingClientRect();x.set((e.clientX-b.left-b.width/2)*.35);y.set((e.clientY-b.top-b.height/2)*.35);}} onMouseLeave={()=>{x.set(0);y.set(0);}}>{children}</motion.div>;};

const Reveal=({children,delay=0})=>(
 <motion.div initial={{opacity:0,y:48,filter:'blur(8px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,margin:'-60px'}} transition={{duration:.95,delay,ease:EASE}}>{children}</motion.div>);

/* per-letter reveal v5: container triggers, NO overflow-hidden clipping */
const Letters=({text,className='',delay=0,style})=>(
 <motion.span className="inline-block" style={{...style,overflow:'visible'}} aria-label={text}
  initial="hidden" whileInView="show" viewport={{once:true,amount:0.25}}
  variants={{hidden:{},show:{transition:{staggerChildren:0.028,delayChildren:delay}}}}>
  {text.split('').map((c,i)=>(
   <motion.span key={i} aria-hidden className={`inline-block ${className}`}
    style={{overflow:'visible',paddingRight:'0.015em',willChange:'transform,opacity'}}
    variants={{hidden:{y:'0.5em',opacity:0,rotate:3},show:{y:0,opacity:1,rotate:0,transition:{duration:.7,ease:EASE}}}}>
    {c===' '?'\u00A0':c}</motion.span>))}
 </motion.span>);

const Head=({num,kicker,title})=>(
 <div className="relative mb-10 sm:mb-14">
  <span aria-hidden className="v4-outline-w absolute -top-12 sm:-top-16 -left-2 font-display font-extrabold leading-none select-none pointer-events-none" style={{fontSize:'clamp(3.5rem,10vw,7rem)',opacity:.35}}>{num}</span>
  <Reveal><p className="font-mono text-[10px] tracking-[0.42em] mb-4" style={{color:ORANGE}}>{num} // {kicker}</p></Reveal>
  <h2 className="font-display font-extrabold" style={{fontSize:'clamp(1.9rem,4.6vw,3.5rem)',lineHeight:1.12,letterSpacing:'-0.01em'}}>{title}</h2>
 </div>);

const CursorGlow=()=>{const x=useSpring(useMotionValue(-400),{stiffness:55,damping:18});const y=useSpring(useMotionValue(-400),{stiffness:55,damping:18});
 const [big,setBig]=useState(false);
 useEffect(()=>{const f=e=>{x.set(e.clientX-280);y.set(e.clientY-280);setBig(!!e.target.closest('a,button'));};
  window.addEventListener('mousemove',f);return()=>window.removeEventListener('mousemove',f);},[x,y]);
 return <motion.div aria-hidden className="fixed top-0 left-0 z-[3] pointer-events-none rounded-full hidden md:block"
  animate={{scale:big?1.5:1,opacity:big?1:.75}} transition={{duration:.4}}
  style={{x,y,width:560,height:560,background:'radial-gradient(circle,rgba(255,106,0,.11),rgba(246,194,107,.05) 45%,transparent 68%)'}}/>;};

const Progress=()=>{const {scrollYProgress}=useScroll();const sx=useSpring(scrollYProgress,{stiffness:120,damping:24});
 return <motion.div className="fixed top-0 left-0 right-0 h-[3px] z-[85] origin-left" style={{scaleX:sx,background:`linear-gradient(90deg,${ORANGE},${GOLD},${PINK},${CYAN})`}}/>;};

/* fluid aurora canvas */
const FluidCanvas=({className=''})=>{const ref=useRef(null);
 useEffect(()=>{const cv=ref.current;if(!cv)return;const ctx=cv.getContext('2d');let raf,t=0;let mx=.72,my=.35;
  const resize=()=>{cv.width=cv.offsetWidth/2;cv.height=cv.offsetHeight/2;};resize();window.addEventListener('resize',resize);
  const move=e=>{mx=e.clientX/window.innerWidth;my=e.clientY/window.innerHeight;};window.addEventListener('mousemove',move);
  const blobs=[{c:'255,106,0',r:.55,s:.5,p:0},{c:'255,78,205',r:.42,s:.34,p:2.1},{c:'76,215,246',r:.38,s:.27,p:4.2},{c:'246,194,107',r:.3,s:.62,p:1.2}];
  const draw=()=>{t+=.008;const W=cv.width,H=cv.height;ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
   blobs.forEach((b,i)=>{const bx=W*(.5+.34*Math.sin(t*b.s+b.p)+(i===0?(mx-.5)*.35:0));
    const by=H*(.5+.3*Math.cos(t*b.s*.8+b.p)+(i===0?(my-.35)*.3:0));const R=Math.max(W,H)*b.r*(1+.12*Math.sin(t+b.p));
    const g=ctx.createRadialGradient(bx,by,0,bx,by,R);g.addColorStop(0,`rgba(${b.c},.34)`);g.addColorStop(1,`rgba(${b.c},0)`);
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(bx,by,R,0,7);ctx.fill();});
   raf=requestAnimationFrame(draw);};draw();
  return ()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize);window.removeEventListener('mousemove',move);};},[]);
 return <canvas ref={ref} aria-hidden className={className} style={{filter:'blur(46px) saturate(1.25)',opacity:.85}}/>;};

/* skippable intro moment */
const Preloader=({done})=>{const [n,setN]=useState(0);
 useEffect(()=>{const c=animate(0,100,{duration:1.5,ease:[.65,0,.35,1],onUpdate:v=>setN(Math.round(v)),onComplete:()=>setTimeout(done,220)});
  const k=e=>{if(e.key==='Escape')done();};window.addEventListener('keydown',k);
  return ()=>{c.stop();window.removeEventListener('keydown',k);};},[done]);
 return (<motion.div exit={{y:'-100%'}} transition={{duration:.85,ease:[.76,0,.24,1]}}
   className="fixed inset-0 z-[100] flex flex-col items-center justify-center cursor-pointer overflow-hidden" style={{background:'#05060a'}} onClick={done} role="button" aria-label="Skip intro">
  <FluidCanvas className="absolute inset-0 w-full h-full"/>
  <div className="relative text-center px-5">
   <p className="font-mono text-[10px] tracking-[0.5em] mb-5" style={{color:ORANGE}}>CREATOR // PORTFOLIO</p>
   <div className="font-display font-extrabold" style={{fontSize:'clamp(2.2rem,8vw,4.8rem)',lineHeight:1.1}}>
    <Letters text="IMRAN" delay={.1}/>{' '}<span className="v4-fire"><Letters text="AHMAD" delay={.35}/></span></div>
   <div className="mt-9 mx-auto w-[min(420px,78vw)] h-[3px] rounded-full overflow-hidden" style={{background:'rgba(255,255,255,.14)'}}>
    <div className="h-full rounded-full" style={{width:`${n}%`,background:`linear-gradient(90deg,${ORANGE},${GOLD})`,transition:'width .12s linear'}}/></div>
   <p className="font-mono text-[11px] tracking-[0.35em] mt-4" style={{color:'rgba(255,255,255,.6)'}}>{n}% · TAP TO ENTER</p>
  </div></motion.div>);};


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
    desc: 'A 3D animated kids channel of short stories with feelings — Roary the Lion, Pip the Bunny, Mimi the Monkey & Gola the Elephant. Original characters and stories produced end-to-end with an AI pipeline: script to final render.',
    metrics: ['original characters', '3D AI pipeline', 'short stories', 'YouTube + IG + FB'],
    profile: {
      platform: 'YT',
      handle: '@pipsiokidsofficial',
      name: 'Pipsio Kids',
      bio: '3D animated short stories · Roary · Pip · Mimi · Gola',
      stat: '16 videos',
      ring: 'linear-gradient(45deg, #ff4e4e, #4cd7f6)',
    },
    links: [
      { icon: FiYoutube, label: '@pipsiokidsofficial', href: 'https://www.youtube.com/@pipsiokidsofficial' },
      { icon: FiInstagram, label: '@pipsiokids', href: 'https://www.instagram.com/pipsiokids/' },
      { icon: FiFacebook, label: 'Facebook Page', href: 'https://www.facebook.com/profile.php?id=61596286498251' },
    ],
  },
  {
    id: 'tinyora',
    tag: 'TINY BUILDS · ASMR · AI MAGIC',
    name: 'Tinyora',
    accent: '#ff4ecd',
    monogram: 'TY',
    desc: 'Tiny builds, satisfying ASMR and AI magic in short-form video — miniature worlds and oddly satisfying transformations, made end-to-end with an AI pipeline for Instagram, YouTube and Facebook.',
    metrics: ['tiny builds', 'ASMR', 'AI magic', 'IG + YT + FB'],
    profile: {
      platform: 'IG',
      handle: '@tinyora.official',
      name: 'Tinyora',
      bio: 'Tiny builds · ASMR · AI magic',
      stat: 'short-form video',
      ring: 'linear-gradient(45deg, #ff4ecd, #f6c26b)',
    },
    links: [
      { icon: FiInstagram, label: '@tinyora.official', href: 'https://www.instagram.com/tinyora.official/' },
      { icon: FiYoutube, label: '@tinyora.official', href: 'https://www.youtube.com/@tinyora.official' },
      { icon: FiFacebook, label: 'Facebook Page', href: 'https://www.facebook.com/profile.php?id=61596276045378' },
    ],
  },
];


const STATS=[{n:4,s:'',l:'brands built & running'},{n:57,s:'+',l:'AI tools shipped'},{n:33,s:'',l:'client pieces — press play'},{n:90,s:'',l:'days hands-free content'}];
const SERVICES=[
 {t:'AI Video Creation',d:'Reels that stop thumbs. Concept → storyboard → AI render → captions → publish-ready.',items:['AI reels & promo videos','3D animation, original characters','Motion graphics & typography','Voice, music & sound design']},
 {t:'Social Media Management',d:'Accounts run like systems — calendars, engines, prime-time clocks, zero missed posts.',items:['IG · FB · YT · Pinterest · LinkedIn','Automated posting pipelines','Hooks, captions & hashtags','Growth reports that mean something']},
 {t:'Content & Design',d:'Thumbnails, carousels and brand kits engineered to be clicked, saved and shared.',items:['Thumbnails that get clicks','Carousels & story sets','Brand kits & visual identity','30–90 day content calendars']}];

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
  { id:'finkibaat-digital-karz', brand:'FinkiBaat', type:'Reel', title:'Digital Karz — Hindi finance reel', img:'finki-digital-karz.jpg', video:'finkibaat-digital-karz', href:'https://www.instagram.com/finkibaat_/', accent:'#4cd7f6' },
  { id:'finkibaat-shaadi-budget', brand:'FinkiBaat', type:'Reel', title:'Shaadi ka Card — Hindi finance reel', img:'finki-shaadi-budget.jpg', video:'finkibaat-shaadi-budget', href:'https://www.instagram.com/finkibaat_/', accent:'#4cd7f6' },
  { id:'finkibaat-post-shaadi', brand:'FinkiBaat', type:'Post', title:'Shaadi Budget — Instagram post design', img:'finki-post-shaadi.jpg', href:'https://www.instagram.com/finkibaat_/', accent:'#4cd7f6' },
  { id:'finkibaat-post-subscriptions', brand:'FinkiBaat', type:'Post', title:'Kab Kaata? ₹99 Subscriptions — post design', img:'finki-post-subscriptions.jpg', href:'https://www.instagram.com/finkibaat_/', accent:'#4cd7f6' },
  { id:'limestone-part1', brand:'Limestone', type:'Reel', title:'Limestone — Part 1 final edit reel', img:'limestone-part1.jpg', video:'limestone-part1', href:'https://www.instagram.com/', accent:'#d4a373' },
  { id:'robus-boxstream', brand:'Robus India', type:'Reel', title:'Robus BoxStream — product reel', img:'robus-boxstream.jpg', video:'robus-boxstream', href:'https://www.instagram.com/robusindia', accent:'#f6c26b' },
  { id:'robus-carousel', brand:'Robus India', type:'Carousel', title:'Smarter Factories — 6-slide carousel', img:'robus-c1.jpg', slides:['robus-c1.jpg','robus-c2.jpg','robus-c3.jpg','robus-c4.jpg','robus-c5.jpg','robus-c6.jpg'], href:'https://www.instagram.com/robusindia', accent:'#f6c26b' },
  { id:'shubham-reel2', brand:'Shubham Associate', type:'Reel', title:'Shubham Associate — promo reel', img:'shubham-reel2.jpg', video:'shubham-reel2', href:'https://www.instagram.com/', accent:'#7ee0a3' },
  { id:'trail-energetic', brand:'Trail-A-Thon', type:'Reel', title:'Trail-A-Thon — energetic reel', img:'trail-energetic.jpg', video:'trail-energetic', href:'https://www.instagram.com/trailathon', accent:'#ff8a4e' },
  { id:'trail-typography', brand:'Trail-A-Thon', type:'Reel', title:'Trail-A-Thon — typography reel v2', img:'trail-typography.jpg', video:'trail-typography', href:'https://www.instagram.com/trailathon', accent:'#ff8a4e' },
  { id:'finkibaat-free-delivery', brand:'FinkiBaat', type:'Reel', title:'Free Delivery — Hindi finance reel', img:'finki-free-delivery.jpg', video:'finkibaat-free-delivery', href:'https://www.instagram.com/finkibaat_/', accent:'#4cd7f6' },
  { id:'trail-last-days', brand:'Trail-A-Thon', type:'Reel', title:'Trail-A-Thon — Last Days reel v3', img:'trail-last-days.jpg', video:'trail-last-days', href:'https://www.instagram.com/trailathon', accent:'#ff8a4e' },
  { id:'trail-missing-runner', brand:'Trail-A-Thon', type:'Reel', title:'Trail-A-Thon — Missing Runner reel', img:'trail-missing-runner.jpg', video:'trail-missing-runner', href:'https://www.instagram.com/trailathon', accent:'#ff8a4e' },
  { id:'trail-post-20off', brand:'Trail-A-Thon', type:'Post', title:'20% Off Early Bird — post design', img:'trail-post-20off.jpg', href:'https://www.instagram.com/trailathon', accent:'#ff8a4e' },
  { id:'trail-post-insert-km', brand:'Trail-A-Thon', type:'Post', title:'Insert KM, Collect Kit — post design', img:'trail-post-insert-km.jpg', href:'https://www.instagram.com/trailathon', accent:'#ff8a4e' },
  { id:'trail-post-not-a-print', brand:'Trail-A-Thon', type:'Post', title:"Not a Print, It's a Trail — post design", img:'trail-post-not-a-print.jpg', href:'https://www.instagram.com/trailathon', accent:'#ff8a4e' },
  { id:'64cl-butter-chicken', brand:'64 CL', type:'Post', title:'Butter Chicken Roll — creative post', img:'64cl-butter-chicken.jpg', href:'https://www.instagram.com/', accent:'#ffb84e' },
  { id:'64cl-chicken-nuggets', brand:'64 CL', type:'Post', title:'Chicken Nuggets — creative post', img:'64cl-chicken-nuggets.jpg', href:'https://www.instagram.com/', accent:'#ffb84e' },
  { id:'64cl-paneer-momos', brand:'64 CL', type:'Post', title:'Paneer Steam Momos — creative post', img:'64cl-paneer-momos.jpg', href:'https://www.instagram.com/', accent:'#ffb84e' },
  { id:'chatspark-reel', brand:'ChatSpark', type:'Reel', title:'ChatSpark — AI video editor assignment reel', img:'chatspark-reel.jpg', video:'chatspark-reel', href:'https://www.instagram.com/', accent:'#a78bfa' },
];
const WORK_BRANDS = ['All Work','Event Hub','FinkiBaat','FinMind','Robus India','Trail-A-Thon','Limestone','Shubham Associate','64 CL','ChatSpark'];
const WORK_TYPES = ['All','Reel','Carousel','Post','Thumbnail'];
const TYPE_STYLE = { Reel:['▶ REEL','#ff4ecd'], Carousel:['▦ CAROUSEL','#4cd7f6'], Thumbnail:['◈ THUMBNAIL','#f6c26b'], Post:['▣ POST','#7ee0a3'] };

const WorkLightbox = ({ item, onClose }) => {
  const [src, setSrc] = useState(null);
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    let live = true;
    if (item?.video) {
      import(`./videos/${item.video}.js`).then(async (m) => {
        if (Array.isArray(m.default)) {
          const parts = await Promise.all(m.default.map((n) => import(`./videos/${n}.js`).then((x) => x.default)));
          if (live) setSrc(parts.join(''));
        } else if (live) setSrc(m.default);
      }).catch(() => {});
    }
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => { live = false; window.removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [item, onClose]);
  if (!item) return null;
  // Aspect per type: Reel + Thumbnail are 9:16, Post + Carousel are 4:5.
  // Width is derived from the height actually available AFTER reserving
  // 190px for overlay padding (24px top + 24px bottom) + caption (~90px)
  // + breathing gap, so the whole piece — image top with a visible gap
  // below the screen top, caption and close button — fits one screen
  // with no scrolling and nothing cut, on laptop, desktop and mobile.
  // Overlay z-index 9999: the site nav (in App, outside this file) sits
  // above the old z-[120] and was covering the image top + close button.
  const tall = Boolean(item.video) || item.type === 'Thumbnail';
  const lightboxWidth = tall
    ? 'min(420px, 94vw, calc((100dvh - 190px) * 9 / 16))'
    : 'min(560px, 94vw, calc((100dvh - 190px) * 4 / 5))';
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 h-[100dvh] overflow-hidden bg-black/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6" style={{zIndex:9999}} onClick={onClose}>
      <motion.div initial={{scale:0.92,y:24}} animate={{scale:1,y:0}} exit={{scale:0.95,y:12}} transition={{duration:0.45,ease:EASE}}
        className="relative w-full max-h-full flex flex-col" style={{maxWidth:lightboxWidth}} onClick={(e)=>e.stopPropagation()}>
        <div className="absolute -inset-4 rounded-[2rem] blur-3xl opacity-30 pointer-events-none" style={{background:item.accent}} />
        <div className="relative shrink min-h-0 rounded-[1.6rem] overflow-hidden border border-white/15 bg-black shadow-2xl">
          {item.video ? (
            src ? <video src={src} poster={CLIENT_IMAGES[item.img]} controls autoPlay playsInline preload="metadata" className="block w-full h-auto max-h-full object-contain bg-black" />
            : <div className="relative"><img src={CLIENT_IMAGES[item.img]} alt={item.title} className="block w-full h-auto max-h-full object-contain opacity-70" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white"><span className="w-14 h-14 rounded-full border-2 border-white/30 border-t-white animate-spin" /><span className="font-mono text-[10px] tracking-[0.3em]">LOADING REEL…</span></div></div>
          ) : item.slides ? (
            <div className="relative">
              <img src={CLIENT_IMAGES[item.slides[slide]]} alt={`${item.title} slide ${slide+1}`} className="block w-full h-auto max-h-full object-contain bg-black" />
              <button aria-label="Previous slide" onClick={()=>setSlide((slide-1+item.slides.length)%item.slides.length)} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur text-white text-lg hover:bg-black/85">‹</button>
              <button aria-label="Next slide" onClick={()=>setSlide((slide+1)%item.slides.length)} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur text-white text-lg hover:bg-black/85">›</button>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex justify-center gap-1.5 px-2 py-1.5 rounded-full bg-black/45 backdrop-blur">{item.slides.map((s,i)=>(<span key={s} className={`h-1.5 rounded-full transition-all ${i===slide?'w-6 bg-white':'w-1.5 bg-white/40'}`} />))}</div>
            </div>
          ) : <img src={CLIENT_IMAGES[item.img]} alt={item.title} className="block w-full h-auto max-h-full object-contain bg-black" />}
        </div>
        <div className="relative shrink-0 mt-3 flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[9px] tracking-[0.3em]" style={{color:item.accent}}>{item.brand.toUpperCase()} · {item.type.toUpperCase()}{item.slides?` · ${slide+1}/${item.slides.length}`:''}</p>
            <h4 className="font-display font-bold text-white text-lg leading-snug mt-1">{item.title}</h4>
          </div>
          <a href={item.href} target="_blank" rel="noreferrer" className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-white/80 border border-white/25 rounded-lg px-3 py-2 hover:bg-white/10"><FiInstagram size={12}/> VIEW</a>
        </div>
        <button aria-label="Close" onClick={onClose} className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-white text-black font-bold shadow-xl hover:rotate-90 transition-transform duration-300">✕</button>
      </motion.div>
    </motion.div>
  );
};



const Hero=({onPlay,entered})=>{
 const ref=useRef(null);
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end start']});
 const bgY=useTransform(scrollYProgress,[0,1],['0%','22%']);
 const bgScale=useTransform(scrollYProgress,[0,1],[1.08,1.22]);
 const fade=useTransform(scrollYProgress,[0,.85],[1,0]);
 const mx=useMotionValue(0),my=useMotionValue(0);
 const rx=useSpring(useTransform(my,[-.5,.5],[7,-7]),{stiffness:90,damping:16});
 const ry=useSpring(useTransform(mx,[-.5,.5],[-9,9]),{stiffness:90,damping:16});
 const l1x=useSpring(useTransform(mx,[-.5,.5],[-26,26]),{stiffness:60,damping:18});
 const l1y=useSpring(useTransform(my,[-.5,.5],[-18,18]),{stiffness:60,damping:18});
 const l2x=useSpring(useTransform(mx,[-.5,.5],[38,-38]),{stiffness:50,damping:18});
 const l2y=useSpring(useTransform(my,[-.5,.5],[26,-26]),{stiffness:50,damping:18});
 const onMove=e=>{mx.set(e.clientX/window.innerWidth-.5);my.set(e.clientY/window.innerHeight-.5);};
 const line=(words,delay)=>words.map((w,i)=>(
   <span key={w} className="inline-block mr-[0.2em]"><Letters text={w} delay={delay+i*.16}
     className={['BRANDS','UP.'].includes(w)?'v4-fire v4-3d':'v4-3d'}/></span>));
 const chip=(label,sub,color,style,anim)=>(
  <motion.div aria-hidden className="absolute z-20 hidden sm:block" style={style}>
   <div className="px-4 py-3 rounded-2xl border text-white" style={{background:'rgba(8,8,14,.55)',backdropFilter:'blur(14px)',borderColor:`${color}66`,boxShadow:`0 18px 50px -14px ${color}88`,animation:anim}}>
    <div className="font-display font-extrabold text-lg leading-none" style={{color}}>{label}</div>
    <div className="font-mono text-[8px] tracking-[0.28em] mt-1.5" style={{color:'rgba(255,255,255,.65)'}}>{sub}</div></div></motion.div>);
 return (
 <section ref={ref} onMouseMove={onMove} className="relative overflow-hidden flex flex-col justify-center" style={{minHeight:'100svh',perspective:1200}}>
  <motion.div aria-hidden className="absolute inset-0" style={{y:bgY,scale:bgScale}}>
   <img src={HERO_BG} alt="" className="w-full h-full object-cover" style={{objectPosition:'68% 50%'}}/>
   <div className="absolute inset-0" style={{background:'linear-gradient(100deg,rgba(5,6,10,.94) 22%,rgba(5,6,10,.55) 52%,rgba(5,6,10,.18) 78%),linear-gradient(to top,#05060a 2%,transparent 34%),linear-gradient(to bottom,rgba(5,6,10,.75),transparent 26%)'}}/>
  </motion.div>
  <FluidCanvas className="absolute inset-0 w-full h-full pointer-events-none"/>
  <motion.span aria-hidden className="v4-outline absolute whitespace-nowrap font-display font-extrabold select-none pointer-events-none z-[1]"
    style={{x:l2x,y:l2y,fontSize:'clamp(4.5rem,15vw,12rem)',opacity:.12,lineHeight:1,top:'7%',left:'-2%'}}>CREATOR</motion.span>
  {chip('▶ REELS','TAP · IT PLAYS',PINK,{x:l1x,y:l1y,right:'7%',top:'21%'},'v4float 6s ease-in-out infinite')}
  {chip('AI VIDEO','3D · MOTION · VOICE',ORANGE,{x:l2x,y:l2y,right:'15%',bottom:'24%'},'v4float 7s ease-in-out infinite reverse')}
  {chip('33 PIECES','REAL CLIENT WORK',CYAN,{x:l1x,y:l2y,right:'4%',bottom:'44%'},'v4float 8s ease-in-out infinite')}
  <motion.div style={{opacity:fade}} className="relative z-10 max-w-[1680px] 2xl:max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 2xl:px-16 w-full pt-28 pb-24">
   <motion.div initial={{opacity:0,y:16}} animate={entered?{opacity:1,y:0}:{}} transition={{delay:.15}}
     className="inline-flex items-center gap-3 font-mono text-[9px] sm:text-[10px] tracking-[0.3em] border rounded-full px-4 py-2 mb-7"
     style={{borderColor:'rgba(255,106,0,.55)',color:ORANGE,background:'rgba(0,0,0,.4)',backdropFilter:'blur(8px)'}}>
    <span className="w-2 h-2 rounded-full animate-pulse shrink-0" style={{background:ORANGE}}/> AI VIDEO EDITOR @ VBF STUDIOS · OPEN FOR HIRE</motion.div>
   <motion.h1 style={{rotateX:rx,rotateY:ry,transformStyle:'preserve-3d',lineHeight:1.06,letterSpacing:'-0.01em',fontSize:'clamp(2.5rem,7.2vw,5.6rem)'}}
     className="font-display font-extrabold">
    <span className="block">{line(['I','BUILD'],.25)}</span>
    <span className="block">{line(['BRANDS'],.6)}</span>
    <span className="block">{line(['THAT','BLOW','UP.'],.85)}</span>
   </motion.h1>
   <motion.p initial={{opacity:0,y:22}} animate={entered?{opacity:1,y:0}:{}} transition={{delay:1.35,duration:.9,ease:EASE}}
     className="mt-7 max-w-[560px] text-[15px] sm:text-[16px] leading-relaxed" style={{color:'rgba(255,255,255,.72)'}}>
    I'm <b className="text-white">Imran Ahmad</b> — developer-turned-creator. I don't just post content, I build
    <b className="text-white"> machines that grow brands</b>: AI reels, carousels, thumbnails and automation
    engines shipping for real client brands, every single day.</motion.p>
   <motion.div initial={{opacity:0,y:22}} animate={entered?{opacity:1,y:0}:{}} transition={{delay:1.5,duration:.9,ease:EASE}}
     className="mt-10 flex flex-wrap gap-4 items-center">
    <Magnetic><a href="mailto:imranaha310@gmail.com?subject=Hiring%20—%20AI%20Video%20/%20Content%20/%20Social%20Media"
      className="inline-flex items-center gap-2 font-bold text-sm px-8 py-4 rounded-full text-white"
      style={{background:`linear-gradient(100deg,${ORANGE},#ff9a3d)`,boxShadow:'0 20px 55px -12px rgba(255,106,0,.8)'}}>Hire Me <FiArrowUpRight/></a></Magnetic>
    <Magnetic><button onClick={()=>onPlay(WORK[0])}
      className="inline-flex items-center gap-3 font-semibold text-sm px-7 py-4 rounded-full border text-white"
      style={{borderColor:'rgba(255,255,255,.35)',background:'rgba(0,0,0,.35)',backdropFilter:'blur(10px)'}}>
      <span className="w-8 h-8 rounded-full flex items-center justify-center text-white" style={{background:PINK}}><FiPlay size={13}/></span> Watch my work</button></Magnetic>
    <Magnetic><a href="/Imran_Ahmad_Creator_Resume.pdf" download="Imran-Ahmad-Creator-Resume.pdf"
      className="v5-shine inline-flex items-center gap-2.5 font-bold text-sm px-7 py-4 rounded-full text-black"
      style={{background:`linear-gradient(100deg,${GOLD},#ffe9c4)`,boxShadow:'0 20px 55px -14px rgba(246,194,107,.75)'}}><FiDownload/> Download Resume</a></Magnetic>
    <Link to="/" className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em]" style={{color:'rgba(255,255,255,.6)'}}><FiArrowLeft/> DEV MODE</Link>
   </motion.div>
  </motion.div>
  <div aria-hidden className="absolute z-10 bottom-6 left-5 sm:left-8 font-mono text-[9px] tracking-[0.3em] hidden md:block" style={{color:'rgba(255,255,255,.5)'}}>
   NOIDA, INDIA // EST. 2026</div>
  <div aria-hidden className="absolute z-10 bottom-6 right-5 sm:right-8 flex flex-col items-center gap-2">
   <span className="font-mono text-[9px] tracking-[0.35em]" style={{color:ORANGE}}>SCROLL</span>
   <span className="block w-[2px] h-10 rounded-full" style={{background:`linear-gradient(${ORANGE},transparent)`,animation:'v4cue 1.8s ease-in-out infinite'}}/></div>
  <svg viewBox="0 0 120 120" aria-hidden className="absolute z-10 top-24 right-5 sm:right-10 w-20 h-20 sm:w-24 sm:h-24" style={{animation:'v4spin 14s linear infinite'}}>
   <defs><path id="circ4" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs>
   <text fill={GOLD} fontSize="10.5" letterSpacing="3.5" fontFamily="monospace"><textPath href="#circ4">PRESS PLAY • REAL WORK • PRESS PLAY •</textPath></text>
   <text x="60" y="66" textAnchor="middle" fill="#fff" fontSize="18">▶</text></svg>
 </section>);};

const Marquee=({items,big=false,reverse=false})=>(
 <div className="relative overflow-hidden py-5 sm:py-7 border-y" style={{borderColor:'rgba(255,255,255,.09)',background:big?'rgba(255,106,0,.06)':'transparent'}}>
  <div className="flex whitespace-nowrap" style={{animation:`v4marquee ${big?24:32}s linear infinite ${reverse?'reverse':''}`,width:'max-content'}}>
   {[0,1].map(k=>(<span key={k} className="flex items-center">{items.map((t,i)=>(
     <span key={i} className="flex items-center"><span className={`font-display font-extrabold tracking-tight px-5 sm:px-7 ${i%2?'v4-outline-w':''}`}
       style={{fontSize:big?'clamp(1.5rem,3.8vw,2.7rem)':'clamp(1.1rem,2.4vw,1.7rem)',color:i%2?'transparent':ORANGE}}>{t}</span>
     <span className="w-2.5 h-2.5 rotate-45 shrink-0" style={{background:i%2?PINK:ORANGE}}/></span>))}</span>))}
  </div></div>);

const Stats=()=>(
 <section className="relative py-12 sm:py-16"><div className="max-w-[1680px] 2xl:max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 2xl:px-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
  {STATS.map((s,i)=>(<Reveal key={s.l} delay={i*.08}><div className="v4-card relative rounded-3xl border p-6 sm:p-7 overflow-hidden h-full"
    style={{borderColor:'rgba(255,255,255,.1)',background:'linear-gradient(160deg,rgba(255,255,255,.05),rgba(255,255,255,.01))'}}>
   <div className="absolute top-0 left-0 right-0 h-[2px]" style={{background:`linear-gradient(90deg,transparent,${[ORANGE,PINK,CYAN,'#b7ff4e'][i]},transparent)`}}/>
   <div className="font-display font-extrabold leading-none v4-fire" style={{fontSize:'clamp(2.1rem,4.5vw,3.3rem)',lineHeight:1.1}}><Counter to={s.n} s={s.s}/></div>
   <div className="font-mono text-[9px] tracking-[0.22em] mt-3 uppercase" style={{color:'rgba(255,255,255,.55)'}}>{s.l}</div></div></Reveal>))}
 </div></section>);

/* scroll-driven horizontal showcase */
const Horizontal=({onPlay})=>{
 const ref=useRef(null);
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']});
 const x=useTransform(scrollYProgress,[0,1],['1%','-88%']);
 const bar=useSpring(scrollYProgress,{stiffness:90,damping:22});
 const reels=WORK.filter(w=>w.video);
 return (<section ref={ref} className="relative" style={{height:'340vh'}}>
  <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-center py-8 sm:py-10">
   <div aria-hidden className="absolute rounded-full pointer-events-none" style={{width:680,height:680,top:-260,right:-140,background:'radial-gradient(circle,rgba(255,106,0,.16),transparent 65%)',filter:'blur(44px)'}}/>
   <div className="relative max-w-[1680px] 2xl:max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 2xl:px-16 w-full flex items-end justify-between gap-4 mb-4 sm:mb-5">
    <div><p className="font-mono text-[10px] tracking-[0.42em] mb-2" style={{color:PINK}}>THE FILMSTRIP // 20 REELS</p>
     <h2 className="font-display font-extrabold" style={{fontSize:'clamp(1.35rem,min(3.6vw,5.2svh),2.6rem)',lineHeight:1.15,overflow:'visible'}}>
      Keep scrolling.<br/><span className="v4-fire">Tap. It plays.</span></h2></div>
    <span className="font-mono text-[10px] tracking-[0.25em] hidden sm:block shrink-0" style={{color:'rgba(255,255,255,.45)'}}>SCROLL →</span></div>
   <motion.div style={{x}} className="relative flex gap-4 sm:gap-6 px-5 sm:px-8 w-max">
    {reels.map((w,i)=>(
     <button key={w.id} onClick={()=>onPlay(w)} aria-label={`Play ${w.title}`}
      className="v4-card group relative shrink-0 text-left rounded-[1.6rem] overflow-hidden border"
      style={{width:'clamp(150px,min(56vw,31svh),250px)',borderColor:'rgba(255,255,255,.15)',transform:`rotate(${i%2?1.1:-1.1}deg)`}}>
      <img src={CLIENT_IMAGES[w.img]} alt={w.title} loading="lazy" className="block w-full h-auto aspect-[9/16] object-contain bg-black transition-transform duration-700 group-hover:scale-105"/>
      <span className="absolute inset-0" style={{background:'linear-gradient(to top,rgba(0,0,0,.92),transparent 55%)'}}/>
      <span className="absolute top-3 left-3 font-mono text-[8px] font-bold tracking-[0.2em] px-2.5 py-1.5 rounded-full text-black" style={{background:w.accent}}>▶ REEL</span>
      <span className="absolute top-3 right-3 font-mono text-[9px] text-white/70">0{i+1}</span>
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center text-white border transition-all duration-500 group-hover:scale-125"
        style={{background:'rgba(255,255,255,.14)',backdropFilter:'blur(10px)',borderColor:'rgba(255,255,255,.45)'}}><FiPlay size={20}/></span>
      <span className="absolute inset-x-0 bottom-0 p-4"><span className="block font-mono text-[8px] tracking-[0.28em]" style={{color:w.accent}}>{w.brand.toUpperCase()}</span>
       <span className="block font-display font-bold text-white text-[15px] leading-snug mt-1">{w.title}</span></span>
     </button>))}
    <div className="shrink-0 flex items-center px-4"><p className="font-display font-extrabold v4-outline-w leading-[0.95]" style={{fontSize:'clamp(1.9rem,4.5vw,3.4rem)',lineHeight:1.1}}>MORE<br/>BELOW ↓</p></div>
   </motion.div>
   <div className="relative max-w-[1680px] 2xl:max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 2xl:px-16 w-full mt-4 sm:mt-5">
    <div className="h-[3px] rounded-full overflow-hidden" style={{background:'rgba(255,255,255,.12)'}}>
     <motion.div className="h-full origin-left rounded-full" style={{scaleX:bar,background:`linear-gradient(90deg,${ORANGE},${PINK})`}}/></div></div>
  </div></section>);};

const Brands=()=>{
 const [open,setOpen]=useState('toolverse');
 return (<section id="ventures" className="relative py-20 sm:py-28">
  <div className="max-w-[1680px] 2xl:max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 2xl:px-16">
   <Head num="02" kicker="PROOF OF WORK" title={<><Letters text="Four brands,"/><br/><span className="v4-fire"><Letters text="built from zero." delay={.25}/></span></>}/>
   <div className="flex flex-wrap gap-3 mb-8" role="tablist" aria-label="Four brands">
    {VENTURES.map(v=>(<button key={v.id} role="tab" aria-selected={open===v.id} onClick={()=>setOpen(v.id)}
      className="relative overflow-hidden font-mono text-[11px] tracking-[0.18em] px-6 py-3.5 rounded-full border transition-all duration-300"
      style={open===v.id?{background:v.accent,color:'#000',fontWeight:800,borderColor:v.accent,boxShadow:`0 14px 44px -10px ${v.accent}`}:{color:'rgba(255,255,255,.65)',borderColor:'rgba(255,255,255,.18)'}}>
      {v.name.toUpperCase()} {open===v.id?'−':'+'}
     </button>))}</div>
   <AnimatePresence mode="wait">{VENTURES.filter(v=>v.id===open).map(v=>(
    <motion.div key={v.id} initial={{opacity:0,y:36,scale:.98,filter:'blur(6px)'}} animate={{opacity:1,y:0,scale:1,filter:'blur(0px)'}} exit={{opacity:0,y:-18,filter:'blur(6px)'}} transition={{duration:.55,ease:EASE}}
     className="relative rounded-[2rem] border p-7 sm:p-12 overflow-hidden" style={{borderColor:`${v.accent}55`,background:`radial-gradient(720px 400px at 85% 0%,${v.accent}24,transparent 60%),rgba(255,255,255,.03)`}}>
     <span aria-hidden className="v4-outline absolute -right-3 -top-8 font-display font-extrabold select-none pointer-events-none" style={{fontSize:'clamp(3.5rem,9vw,6.5rem)',opacity:.28,lineHeight:1}}>{v.monogram}</span>
     <div className="relative grid md:grid-cols-[auto_1fr] gap-7 sm:gap-9 items-start">
      {v.logo?<motion.img src={v.logo} alt={`${v.name} logo`} initial={{rotate:-6,scale:.85}} animate={{rotate:0,scale:1}} transition={{duration:.7,ease:EASE}}
        className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-contain p-3 border" style={{background:'rgba(0,0,0,.5)',borderColor:'rgba(255,255,255,.16)'}}/>
      :<motion.div initial={{rotate:-6,scale:.85}} animate={{rotate:0,scale:1}} transition={{duration:.7,ease:EASE}} aria-label={`${v.name} logo`}
        className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl border flex items-center justify-center font-display font-extrabold text-3xl" style={{background:'rgba(0,0,0,.5)',borderColor:`${v.accent}66`,color:v.accent}}>{v.monogram}</motion.div>}
      <div><p className="font-mono text-[9px] tracking-[0.35em]" style={{color:v.accent}}>{v.tag}</p>
       <h3 className="font-display font-extrabold mt-2" style={{fontSize:'clamp(1.8rem,4.2vw,3rem)',lineHeight:1.12}}>{v.name}</h3>
       <p className="mt-4 max-w-[640px] leading-relaxed" style={{color:'rgba(255,255,255,.68)'}}>{v.desc}</p>
       <div className="flex flex-wrap gap-2 mt-6">{v.metrics.map(m=>(<span key={m} className="font-mono text-[10px] px-3 py-2 rounded-full border" style={{borderColor:'rgba(255,255,255,.16)',color:'rgba(255,255,255,.75)'}}>{m}</span>))}</div>
       <div className="flex flex-wrap gap-x-7 gap-y-3 mt-7">{v.links.map(l=>(
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-[11px] hover:underline" style={{color:v.accent}}><l.icon size={14}/>{l.label}<FiArrowUpRight size={11}/></a>))}</div>
      </div></div>
    </motion.div>))}</AnimatePresence>
  </div></section>);};

const Experience=()=>(
 <section id="experience" className="relative py-20 sm:py-28 border-t overflow-hidden" style={{borderColor:'rgba(255,255,255,.08)'}}>
  <div aria-hidden className="absolute rounded-full pointer-events-none" style={{width:620,height:620,bottom:-300,right:-160,background:'radial-gradient(circle,rgba(255,106,0,.13),transparent 65%)',filter:'blur(44px)'}}/>
  <div className="relative max-w-[1680px] 2xl:max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 2xl:px-16">
   <Head num="03" kicker="EXPERIENCE · TIMELINE" title={<><Letters text="Currently editing"/><br/><span className="v4-fire"><Letters text="for real clients." delay={.3}/></span></>}/>
   <div className="relative pl-8 sm:pl-14">
    <motion.div initial={{scaleY:0}} whileInView={{scaleY:1}} viewport={{once:true}} transition={{duration:1.5,ease:EASE}}
      className="absolute left-[7px] sm:left-[13px] top-2 bottom-2 w-[3px] origin-top rounded-full" style={{background:`linear-gradient(${ORANGE},${PINK},${CYAN})`}}/>
    {[
     {d:'9 DEC 2026 — PRESENT',t:'AI Video Editor · VBF Studios',href:'https://vbfstudios.com/',c:ORANGE,body:'AI reels, promo videos, thumbnails, carousels and social content for client brands — concept and storyboard to final render, captions and publish-ready files.',chips:['Event Hub','FinkiBaat','FinMind','Robus India','Trail-A-Thon','Limestone','Shubham Associate','64 CL']},
     {d:'NOV 2026 — PRESENT',t:'Founder · ToolVerse / Aurelian Canvas / Pipsio Kids / Tinyora',c:PINK,body:'Four brands built from zero and run daily by automation engines I coded — content calendars, AI pipelines, multi-platform publishing.',chips:['57+ AI tools','16K art label','3D kids universe','tiny builds & ASMR']},
     {d:'AUG — NOV 2025',t:'AI Full Stack Developer · MyVirtualMate, Melbourne (Remote)',c:CYAN,body:'Built and shipped web products with AI-assisted development, plus social media content for client projects.',chips:['Remote · Australia','Lovable · Cursor · n8n']},
    ].map((j,i)=>(
     <Reveal key={j.t} delay={i*.1}><div className="relative pb-12 last:pb-0">
      <span className="absolute -left-8 sm:-left-14 top-2 w-[17px] h-[17px] sm:w-[29px] sm:h-[29px] rounded-full border-4" style={{background:j.c,borderColor:'#05060a',boxShadow:`0 0 28px ${j.c}`}}/>
      <p className="font-mono text-[10px] tracking-[0.32em]" style={{color:j.c}}>{j.d}</p>
      <h3 className="font-display font-extrabold mt-2" style={{fontSize:'clamp(1.35rem,3vw,2.1rem)',lineHeight:1.2}}>
       {j.href?<a href={j.href} target="_blank" rel="noreferrer" className="hover:underline">{j.t} <FiArrowUpRight className="inline" size={22}/></a>:j.t}</h3>
      <p className="mt-3 max-w-[700px] leading-relaxed" style={{color:'rgba(255,255,255,.65)'}}>{j.body}</p>
      <div className="flex flex-wrap gap-2 mt-5">{j.chips.map(c=>(<span key={c} className="font-mono text-[10px] px-3 py-2 rounded-full border" style={{borderColor:'rgba(255,255,255,.16)',color:'rgba(255,255,255,.75)'}}>{c}</span>))}</div>
     </div></Reveal>))}
   </div></div></section>);

const ClientWork=({onPlay})=>{
 const [brand,setBrand]=useState('All Work');const [type,setType]=useState('All');
 const [expanded,setExpanded]=useState(false);
 const shown=WORK.filter(w=>(brand==='All Work'||w.brand===brand)&&(type==='All'||w.type===type));
 const pill=(active)=>({fontFamily:'monospace',fontSize:10,letterSpacing:'.16em',padding:'10px 18px',borderRadius:999,border:'1px solid',transition:'all .3s',cursor:'pointer',
   ...(active?{background:ORANGE,color:'#fff',fontWeight:800,borderColor:ORANGE,boxShadow:'0 12px 38px -10px rgba(255,106,0,.85)'}:{color:'rgba(255,255,255,.6)',borderColor:'rgba(255,255,255,.18)'})});
 return (<section id="client-work" className="relative py-20 sm:py-28 border-t overflow-hidden" style={{borderColor:'rgba(255,255,255,.08)'}}>
  <FluidCanvas className="absolute inset-0 w-full h-full pointer-events-none opacity-40"/>
  <div className="relative max-w-[1680px] 2xl:max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 2xl:px-16">
   <Head num="01" kicker="CLIENT WORK · PRESS PLAY" title={<><Letters text="Real work. Real brands."/><br/><span className="v4-fire"><Letters text="Press play & watch." delay={.4}/></span></>}/>
   {(()=>{const visibleBrands=expanded?WORK_BRANDS:(()=>{const first=WORK_BRANDS.slice(0,4);return first.includes(brand)?first:[WORK_BRANDS[0],...WORK_BRANDS.slice(1,3),brand];})();
   const visibleTypes=expanded?WORK_TYPES:(()=>{const first=WORK_TYPES.slice(0,4);return first.includes(type)?first:[WORK_TYPES[0],...WORK_TYPES.slice(1,3),type];})();
   const allPill=(selected,expanded)=>({...pill(selected&&expanded),...(selected&&!expanded?{background:'rgba(255,106,0,.28)',color:'#ffb27a',fontWeight:800,borderColor:'rgba(255,106,0,.45)',boxShadow:'none'}:{}),...(!selected&&expanded?{background:'rgba(255,106,0,.16)',color:'#ffb27a',borderColor:'rgba(255,106,0,.5)'}:{})});
   return (<>
   <div className="flex gap-2.5 mb-3 overflow-x-auto v4-hide-scroll sm:flex-wrap" style={{transition:'all .35s ease'}}>{visibleBrands.map(b=>(b==='All Work'
     ?<button key={b} aria-expanded={expanded} onClick={()=>{setBrand('All Work');setExpanded(o=>!o);}} style={{...allPill(brand===b,expanded),flexShrink:0}}>{b.toUpperCase()} {expanded?'−':'+'}</button>
     :<button key={b} onClick={()=>{if(brand===b){setBrand('All Work');if(type==='All')setExpanded(false);}else{setBrand(b);setExpanded(true);}}} style={{...pill(brand===b),flexShrink:0}}>{b.toUpperCase()}</button>))}</div>
   <div className="flex gap-2.5 mb-11 items-center overflow-x-auto v4-hide-scroll sm:flex-wrap" style={{transition:'all .35s ease'}}>{visibleTypes.map(t=>(t==='All'
     ?<button key={t} aria-expanded={expanded} onClick={()=>{setType('All');setExpanded(o=>!o);}} style={{...allPill(type===t,expanded),flexShrink:0}}>ALL FORMATS {expanded?'−':'+'}</button>
     :<button key={t} onClick={()=>{if(type===t){setType('All');if(brand==='All Work')setExpanded(false);}else{setType(t);setExpanded(true);}}} style={{...pill(type===t),flexShrink:0}}>{`${TYPE_STYLE[t][0]}S`}</button>))}
    <span className="font-mono text-[10px] tracking-[0.25em] shrink-0" style={{color:'rgba(255,255,255,.45)'}}>{shown.length} PIECES</span></div>
   </>);})()}
   <motion.div layout className="columns-2 md:columns-3 xl:columns-4 2xl:columns-5 gap-3.5 sm:gap-6">
    <AnimatePresence mode="popLayout">{shown.map((w,i)=>(
     <motion.button layout key={w.id} initial={{opacity:0,scale:.9,y:28,rotate:i%2?1.5:-1.5}} animate={{opacity:1,scale:1,y:0,rotate:0}} exit={{opacity:0,scale:.9}} transition={{duration:.55,delay:(i%8)*.05,ease:EASE}}
      onClick={()=>onPlay(w)} className={`v4-card group relative w-full mb-3.5 sm:mb-6 break-inside-avoid text-left overflow-hidden rounded-[1.5rem] sm:rounded-[1.7rem] border bg-[#0b0b12] ${expanded||i<2?'block':i===2?'hidden md:block':i===3?'hidden xl:block':i===4?'hidden 2xl:block':'hidden'}`} style={{borderColor:'rgba(255,255,255,.13)'}} aria-label={`Open ${w.title}`}>
      <img src={CLIENT_IMAGES[w.img]} alt={`${w.brand} — ${w.title}`} loading="lazy" className={`block w-full h-auto object-contain bg-black ${w.type==='Post'||w.type==='Carousel'?'':'transition-transform duration-700 group-hover:scale-[1.03]'}`}/>
      {w.type!=='Post'&&w.type!=='Carousel'&&<span className="absolute inset-0" style={{background:'linear-gradient(to top,rgba(0,0,0,.92),transparent 55%)'}}/>}
      {w.type!=='Post'&&w.type!=='Carousel'&&<span className="absolute top-3 left-3 font-mono text-[8.5px] font-bold tracking-[0.2em] px-2.5 py-1.5 rounded-full text-black" style={{background:TYPE_STYLE[w.type][1]}}>{TYPE_STYLE[w.type][0]}</span>}
      {w.video&&<span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white border transition-all duration-500 group-hover:scale-125"
        style={{background:'rgba(255,255,255,.14)',backdropFilter:'blur(10px)',borderColor:'rgba(255,255,255,.45)'}}><FiPlay size={19}/></span>}
      {(w.type==='Post'||w.type==='Carousel')?(
       <span className="block p-3.5 sm:p-4" style={{background:'linear-gradient(160deg,rgba(255,255,255,.06),rgba(255,255,255,.015))',borderTop:'1px solid rgba(255,255,255,.09)'}}>
        <span className="flex items-center justify-between gap-2">
         <span className="font-mono text-[8.5px] tracking-[0.28em]" style={{color:w.accent}}>{w.brand.toUpperCase()}</span>
         <span className="font-mono text-[8px] font-bold tracking-[0.18em] px-2 py-1 rounded-full text-black shrink-0" style={{background:TYPE_STYLE[w.type][1]}}>{TYPE_STYLE[w.type][0]}{w.slides?` · 1/${w.slides.length}`:''}</span>
        </span>
        <span className="block font-display font-bold text-[13px] sm:text-[14px] leading-snug text-white mt-1.5">{w.title}</span>
        <span className="block font-mono text-[9px] tracking-[0.2em] mt-1.5" style={{color:'rgba(255,255,255,.55)'}}>{w.slides?'TAP TO SWIPE':'TAP TO VIEW'}</span>
       </span>
      ):(
       <span className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4"><span className="block font-mono text-[8.5px] tracking-[0.28em]" style={{color:w.accent}}>{w.brand.toUpperCase()}</span>
        <span className="block font-display font-bold text-[13px] sm:text-[14px] leading-snug text-white mt-1">{w.title}</span>
        <span className="block font-mono text-[9px] tracking-[0.2em] mt-1.5" style={{color:'rgba(255,255,255,.55)'}}>{w.video?'TAP TO PLAY':'TAP TO VIEW'}</span></span>
      )}
     </motion.button>))}</AnimatePresence>
   </motion.div>
   {shown.length===0&&<p className="text-center py-12" style={{color:'rgba(255,255,255,.55)'}}>No pieces in this combination yet — try another filter.</p>}
  </div></section>);};

const Services=()=>(
 <section className="relative py-20 sm:py-28 border-t" style={{borderColor:'rgba(255,255,255,.08)'}}>
  <div className="max-w-[1680px] 2xl:max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 2xl:px-16">
   <Head num="04" kicker="HIRE ME FOR" title={<><Letters text="What I can run"/><br/><span className="v4-fire"><Letters text="for your brand." delay={.3}/></span></>}/>
   <div className="grid md:grid-cols-3 gap-5">{SERVICES.map((s,i)=>(
    <Reveal key={s.t} delay={i*.1}><div className="v4-card v5-shine relative h-full rounded-[1.8rem] border p-7 sm:p-8 overflow-hidden"
      style={{borderColor:'rgba(255,255,255,.11)',background:'linear-gradient(165deg,rgba(255,255,255,.055),rgba(255,255,255,.01))'}}>
     <span aria-hidden className="v4-outline absolute -right-2 -top-6 font-display font-extrabold select-none" style={{fontSize:'4.2rem',opacity:.3,lineHeight:1}}>0{i+1}</span>
     <h3 className="relative font-display font-extrabold text-2xl tracking-tight">{s.t}</h3>
     <p className="relative mt-3 text-sm leading-relaxed" style={{color:'rgba(255,255,255,.62)'}}>{s.d}</p>
     <ul className="relative mt-6 flex flex-col gap-2.5">{s.items.map(it=>(
      <li key={it} className="flex gap-2.5 text-[13px]" style={{color:'rgba(255,255,255,.72)'}}><FiCheck className="mt-0.5 shrink-0" style={{color:'#b7ff4e'}}/>{it}</li>))}</ul>
    </div></Reveal>))}</div>
  </div></section>);


const Process=()=>{const ref=useRef(null);
 const {scrollYProgress}=useScroll({target:ref,offset:['start 75%','end 45%']});
 const line=useSpring(scrollYProgress,{stiffness:80,damping:22});
 const steps=[
  {n:'01',t:'Hook first',d:'Frame one stops the thumb — concept, storyboard and the exact first-second gag locked before any render.',c:ORANGE},
  {n:'02',t:'AI production',d:'Characters, scenes and motion generated, then edited frame-synced: voice, captions, music, typography.',c:PINK},
  {n:'03',t:'Polish & package',d:'Thumbnail, carousel, caption, hashtags — every format the platform rewards, ready to publish.',c:CYAN},
  {n:'04',t:'Publish & learn',d:'Prime-time posting, replies, and numbers reviewed — what worked becomes the next hook.',c:'#b7ff4e'}];
 const tools=['Google Flow','Veo','Gemini','CapCut','Canva','ElevenLabs','n8n','React','Tailwind','Framer Motion'];
 return (<section ref={ref} className="relative py-20 sm:py-28 border-t overflow-hidden" style={{borderColor:'rgba(255,255,255,.08)'}}>
  <img src={STUDIO_BG} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-[0.34] pointer-events-none"/>
  <div aria-hidden className="absolute inset-0 pointer-events-none" style={{background:'linear-gradient(to bottom,#05060a,rgba(5,6,10,.55) 30%,rgba(5,6,10,.55) 70%,#05060a)'}}/>
  <div className="relative max-w-[1680px] 2xl:max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 2xl:px-16">
   <Head num="05" kicker="HOW I WORK" title={<><Letters text="From idea to"/><br/><span className="v4-fire"><Letters text="posted. Fast." delay={.25}/></span></>}/>
   <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
    <div aria-hidden className="absolute left-0 right-0 top-9 h-[2px] hidden lg:block" style={{background:'rgba(255,255,255,.1)'}}>
     <motion.div className="h-full origin-left" style={{scaleX:line,background:`linear-gradient(90deg,${ORANGE},${PINK},${CYAN},#b7ff4e)`}}/></div>
    {steps.map((st,i)=>(<Reveal key={st.n} delay={i*.12}>
     <div className="v5-lift v5-shine relative h-full rounded-[1.6rem] border p-6 sm:p-7" style={{borderColor:'rgba(255,255,255,.12)',background:'rgba(8,8,14,.72)',backdropFilter:'blur(12px)'}}>
      <div className="w-[52px] h-[52px] rounded-2xl flex items-center justify-center font-display font-extrabold text-lg relative z-10"
        style={{background:`${st.c}22`,color:st.c,border:`1px solid ${st.c}66`,boxShadow:`0 12px 36px -10px ${st.c}`}}>{st.n}</div>
      <h3 className="font-display font-extrabold text-xl mt-5" style={{lineHeight:1.2}}>{st.t}</h3>
      <p className="mt-2.5 text-sm leading-relaxed" style={{color:'rgba(255,255,255,.64)'}}>{st.d}</p>
     </div></Reveal>))}
   </div>
   <Reveal delay={.15}><div className="mt-10 flex flex-wrap items-center gap-2.5">
    <span className="font-mono text-[9px] tracking-[0.3em] mr-2" style={{color:ORANGE}}>TOOLBOX //</span>
    {tools.map((t,i)=>(<motion.span key={t} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05,duration:.5,ease:EASE}}
      className="font-mono text-[10px] px-3.5 py-2 rounded-full border" style={{borderColor:'rgba(255,255,255,.18)',color:'rgba(255,255,255,.78)',background:'rgba(0,0,0,.45)'}}>{t}</motion.span>))}
   </div></Reveal>
  </div></section>);};

const Hire=()=>{const ref=useRef(null);
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','end end']});
 const y=useTransform(scrollYProgress,[0,1],[70,0]);const sc=useTransform(scrollYProgress,[0,1],[.94,1]);
 return (
 <section ref={ref} className="relative py-24 sm:py-36 border-t overflow-hidden text-center" style={{borderColor:'rgba(255,255,255,.08)'}}>
  <img src={STUDIO_BG} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-[0.28] pointer-events-none"/>
  <div aria-hidden className="absolute inset-0 pointer-events-none" style={{background:'radial-gradient(760px 420px at 50% 42%,transparent,rgba(5,6,10,.88) 78%)'}}/>
  <FluidCanvas className="absolute inset-0 w-full h-full pointer-events-none"/>
  <motion.div style={{y,scale:sc}} className="relative max-w-[1100px] mx-auto px-5">
   <Reveal><p className="font-mono text-[10px] tracking-[0.45em]" style={{color:ORANGE}}>READY // WHEN YOU ARE</p>
   <h2 className="font-display font-extrabold mt-6" style={{fontSize:'clamp(2.1rem,5.8vw,4.4rem)',lineHeight:1.14,letterSpacing:'-0.01em'}}>
    <Letters text="LET'S MAKE YOUR"/><br/><Letters text="BRAND " delay={.35}/><span className="v4-fire v4-3d"><Letters text="IMPOSSIBLE" delay={.55}/></span><br/><Letters text="TO IGNORE." delay={.9}/></h2>
   <p className="mt-7 max-w-[540px] mx-auto leading-relaxed" style={{color:'rgba(255,255,255,.68)'}}>AI video, content creation or social media management — tell me what you're building, and I'll show you the engine that runs it.</p>
   <div className="mt-11 flex flex-wrap justify-center gap-4">
    <Magnetic><a href="mailto:imranaha310@gmail.com?subject=Hiring%20—%20AI%20Video%20/%20Content%20/%20Social%20Media"
      className="inline-flex items-center gap-2.5 font-bold text-sm px-9 py-4 rounded-full text-white"
      style={{background:`linear-gradient(100deg,${ORANGE},#ff9a3d)`,boxShadow:'0 24px 65px -14px rgba(255,106,0,.85)'}}><FiMail/> imranaha310@gmail.com</a></Magnetic>
    <Magnetic><a href="/Imran_Ahmad_Creator_Resume.pdf" download="Imran-Ahmad-Creator-Resume.pdf"
      className="inline-flex items-center gap-2.5 font-semibold text-sm px-8 py-4 rounded-full border text-white"
      style={{borderColor:'rgba(255,255,255,.32)',background:'rgba(0,0,0,.35)',backdropFilter:'blur(10px)'}}><FiDownload/> Creator Resume</a></Magnetic>
   </div>
   <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3">
    {[{icon:FiInstagram,label:'AURELIAN CANVAS',href:'https://www.instagram.com/aureliancanvas/'},{icon:FiYoutube,label:'PIPSIO KIDS',href:'https://www.youtube.com/@pipsiokidsofficial'},{icon:FiGlobe,label:'TOOLVERSE',href:'https://toolverse-official.vercel.app/'},{icon:FaPinterestP,label:'PINTEREST',href:'https://in.pinterest.com/AurelianCanvas/'}].map(l=>(
     <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] hover:underline" style={{color:'rgba(255,255,255,.62)'}}><l.icon size={14}/>{l.label}</a>))}
   </div></Reveal>
  </motion.div></section>);};

const CreatorMode=()=>{
 const [open,setOpen]=useState(null);
 const [entered,setEntered]=useState(false);
 useEffect(()=>{document.body.style.overflow=entered?'':'hidden';
  return ()=>{document.body.style.overflow='';};},[entered]);
 return (<div className="relative overflow-x-clip" style={{background:'#05060a',color:'#fff'}}>
  <style>{css}</style><Progress/><CursorGlow/>
  <div aria-hidden className="fixed inset-[-50%] z-[2] pointer-events-none opacity-[0.05]"
    style={{backgroundImage:'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27160%27 height=%27160%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence baseFrequency=%270.9%27 numOctaves=%272%27/%3E%3C/filter%3E%3Crect width=%27160%27 height=%27160%27 filter=%27url(%23n)%27 opacity=%270.6%27/%3E%3C/svg%3E")',animation:'v4grain 9s steps(6) infinite'}}/>
  <AnimatePresence>{!entered&&<Preloader done={()=>setEntered(true)}/>}</AnimatePresence>
  <Hero onPlay={setOpen} entered={entered}/>
  <Marquee big items={['AI VIDEO','REELS THAT STOP THUMBS','BRAND BUILDING','AUTOMATION ENGINES','3D ANIMATION','CONTENT SYSTEMS']}/>
  <Stats/>
  <ClientWork onPlay={setOpen}/>
  <Horizontal onPlay={setOpen}/>
  <Brands/>
  <Marquee reverse items={['EVENT HUB','FINKIBAAT','FINMIND','ROBUS INDIA','TRAIL-A-THON','64 CL','CHATSPARK','VBF STUDIOS']}/>
  <Experience/>
  <Services/>
  <Process/>
  <Hire/>
  <AnimatePresence>{open&&<WorkLightbox item={open} onClose={()=>setOpen(null)}/>}</AnimatePresence>
 </div>);};

export default CreatorMode;
