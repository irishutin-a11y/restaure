const { Button, PictoIcon } = window.RestaureDesignSystem_0181b5;
const P = "../../assets/photos/";
const L = "../../assets/logos/";
const A = "../../assets/";
const PHOTOS = ["kitchen-team-01","gathering-01","jobdating-01","kitchen-team-02","tasting-01","gathering-02","kitchen-team-03"];

function Logo({file="logo-secondary-jaune.svg",color,width,height,margin}){
  const [svg,setSvg]=React.useState(null);
  React.useEffect(()=>{fetch(L+file).then(r=>r.text()).then(setSvg);},[file]);
  return <div style={{width,height,margin,color,display:'inline-block'}} className="logo-inline" dangerouslySetInnerHTML={{__html:svg||''}}/>;
}

function useReveal(){
  const ref = React.useRef(null);
  React.useEffect(()=>{
    const el = ref.current; if(!el) return;
    const io = new IntersectionObserver(([e])=>{ if(e.isIntersecting){ el.classList.add('in'); io.unobserve(el); } },{threshold:.12});
    io.observe(el);
    const t = setTimeout(()=>el.classList.add('in'), 700);
    return ()=>{ io.disconnect(); clearTimeout(t); };
  },[]);
  return ref;
}
function Reveal({children,delay=0,style,as='div'}){
  const ref = useReveal();
  return React.createElement(as,{ref,className:'reveal',style:{...style,transitionDelay:delay+'ms'}},children);
}

function UrgencyBar(){
  return <div className="urgency-bar">
    <span style={{fontWeight:700}}>Besoin d'aide tout de suite ?</span>
    <a href="tel:116006">📞 France Victimes — 116 006</a>
    <a href="tel:3919">📞 Solidarité Femmes — 3919</a>
    <a href="reagir.html" style={{opacity:.9}}>Aller à (Ré)agir</a>
  </div>;
}

const NAV_ITEMS = [["index.html","S'inspirer","inspirer.html"],["engager.html","S'engager","engager.html"],["former.html","Se former","former.html"],["outiller.html","S'outiller","outiller.html"],["reagir.html","(Ré)agir","reagir.html"]];

function MegaGroup({label,items}){
  const [open,setOpen] = React.useState(false);
  return React.createElement('div',{className:'nav-group'+(open?' open':''),onClick:()=>setOpen(o=>!o)},
    React.createElement('span',{className:'nav-link',style:{color:label==='(Ré)agir'?'var(--orange)':'var(--jaune)',fontWeight:700,fontSize:14,letterSpacing:'.03em',textTransform:'uppercase',cursor:'pointer',whiteSpace:'nowrap'}},label+' ▾'),
    React.createElement('div',{className:'mega-menu'},items.map(([href,title,desc])=>React.createElement('a',{key:href,href},React.createElement('b',null,title),React.createElement('span',null,desc))))
  );
}

function Nav(){
  const [compact,setCompact] = React.useState(false);
  React.useEffect(()=>{
    const onScroll=()=>setCompact(window.scrollY>60);
    window.addEventListener('scroll',onScroll,{passive:true});
    return ()=>window.removeEventListener('scroll',onScroll);
  },[]);
  return <header style={{position:'sticky',top:39,left:0,right:0,zIndex:20,display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'space-between',gap:'10px 28px',padding:compact?'12px 40px':'26px 40px',background:'var(--vert-deep)',boxShadow:compact?'0 6px 20px rgba(0,0,0,.25)':'none',transition:'padding .3s,background .3s,box-shadow .3s'}}>
    <a href="index.html" style={{lineHeight:0}}><Logo color="var(--jaune)" width={150} height={compact?24:30} margin="0"/></a>
    <nav style={{display:'flex',gap:36,alignItems:'center',flexWrap:'wrap',rowGap:8}}>
      <a href="former.html" className="nav-link" style={{color:'var(--jaune)',fontWeight:700,fontSize:14,letterSpacing:'.03em',textTransform:'uppercase',textDecoration:'none'}}>Formations</a>
      <MegaGroup label="Ressources" items={[
        ["engager.html","S'engager","Annuaire des associations"],
        ["inspirer.html","S'inspirer","Podcasts et vidéos"],
        ["outiller.html","S'outiller","Fournisseurs, ressources bien-être, violentomètre"],
      ]}/>
      <MegaGroup label="(Ré)agir" items={[
        ["reagir.html#violentometre","Violentomètre","Évaluer une situation en 2 min"],
        ["reagir.html","Signaler / WeBlame","Témoigner en toute confidentialité"],
        ["accompagnement-juridique.html","Accompagnement juridique","Être mis·e en relation avec un·e juriste"],
      ]}/>
      <Button variant="jaune" size="sm" href="diagnostic.html">Auto-diagnostic</Button>
    </nav>
  </header>;
}

function Footer(){
  return <footer style={{background:'var(--noir)',color:'var(--creme)',padding:'48px 40px',textAlign:'center'}}>
    <div style={{marginBottom:10,fontWeight:700}}>Instagram : <span className="placeholder">[PLACEHOLDER]</span></div>
    <div style={{marginBottom:28,opacity:.8}}>Nous contacter : hello@mouvement-restaure.com</div>
    <Logo color="var(--creme)" width={170} height={38} margin="0 auto"/>
  </footer>;
}

function Chip({active,onClick,children,count}){
  return <button onClick={onClick} style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8,width:'100%',textAlign:'left',padding:'12px 16px',borderRadius:'var(--radius-sm)',border:'none',cursor:'pointer',fontFamily:'var(--font-body)',fontWeight:700,fontSize:'var(--text-small)',background:active?'var(--jaune)':'transparent',color:'var(--creme)'}}>
    <span style={{color:active?'var(--noir)':'var(--creme)'}}>{children}</span>
    {count!=null && <span style={{background:active?'rgba(29,29,27,.15)':'rgba(255,246,237,.12)',color:active?'var(--noir)':'var(--creme)',borderRadius:'var(--radius-pill)',padding:'1px 8px',fontSize:11}}>{count}</span>}
  </button>;
}

function ItemCard({item}){
  return <Reveal style={{display:'block'}}>
    <div className="card-hover card-color-hover" style={{background:'var(--surface-2)',borderRadius:'var(--radius-lg)',overflow:'hidden',height:'100%',display:'flex',flexDirection:'column'}}>
      <div style={{width:'100%',aspectRatio:'4/3',background:item.image?`url(${P}${item.image}.jpg) center/cover`:'rgba(29,29,27,.06)',display:'flex',alignItems:'flex-start',padding:14,gap:8,flexWrap:'wrap'}}>
        <span className="badge" style={{background:'var(--noir)',color:'var(--creme)'}}>{item.kicker}</span>
      </div>
      <div style={{padding:'18px 20px 22px',display:'flex',flexDirection:'column',gap:10,flex:1}}>
        <h3 style={{fontSize:'var(--text-h3)',margin:0}}>{item.title}</h3>
        {item.byline && <div style={{fontSize:'var(--text-small)',opacity:.65}}>{item.byline}</div>}
        <p style={{fontSize:'var(--text-small)',opacity:.8,lineHeight:'var(--lh-normal)',margin:0,flex:1}}>{item.desc}</p>
        {item.meta && <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{[item.categoryLabel,...(item.meta||[])].map((m,i)=><span key={item.categoryId+'-'+i} className="chip">{m}</span>)}</div>}
        <div className="card-cta" style={{marginTop:'auto',paddingTop:6}}>
          <Button variant="ghost" size="sm" href={item.cta.href} onClick={item.cta.href==='#'?(e)=>e.preventDefault():undefined}>{item.cta.label}{item.cta.external?' ↗':' →'}</Button>
        </div>
      </div>
    </div>
  </Reveal>;
}

function FilterPage({current,eyebrow,title,desc,icon,items,categories}){
  const total = items.length;
  const [active,setActive] = React.useState('all');
  const filtered = active==='all' ? items : items.filter(i=>i.categoryId===active);
  return <React.Fragment>
    <UrgencyBar/><Nav/>
    <section style={{padding:'56px 40px 90px',background:'var(--creme)',marginTop:100}}>
      <div style={{maxWidth:1300,margin:'0 auto',display:'grid',gridTemplateColumns:'240px 1fr',gap:28,alignItems:'start'}}>
        <Reveal style={{background:'var(--vert-deep)',borderRadius:'var(--radius-lg)',padding:20,position:'sticky',top:150}}>
          <div style={{color:'var(--jaune)',fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'.04em',marginBottom:4,opacity:.7}}>{eyebrow}</div>
          <div style={{color:'var(--creme)',fontSize:'var(--text-h3)',fontFamily:'var(--font-display)',marginBottom:14}}>Thématiques</div>
          <div style={{display:'flex',flexDirection:'column',gap:2}}>
            <Chip active={active==='all'} onClick={()=>setActive('all')} count={total}>Toutes les thématiques</Chip>
            {categories.map(c=><Chip key={c.id} active={active===c.id} onClick={()=>setActive(c.id)} count={c.count}>{c.label}</Chip>)}
          </div>
        </Reveal>
        <div>
          <Reveal style={{background:'var(--vert-deep)',borderRadius:'var(--radius-lg)',padding:'32px 34px',marginBottom:24,display:'flex',flexDirection:'column',gap:10}}>
            <PictoIcon name={icon} color="jaune" size={38}/>
            <span className="badge" style={{background:'var(--jaune)',color:'var(--noir)',alignSelf:'flex-start'}}>{eyebrow}</span>
            <h1 style={{color:'var(--creme)',fontSize:'var(--text-display-2)',margin:'4px 0 6px'}}>{title}</h1>
            <p style={{color:'var(--creme)',opacity:.8,fontSize:'var(--text-body)',maxWidth:600,margin:0}}>{desc}</p>
          </Reveal>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))',gap:18}}>
            {filtered.map((it,i)=><ItemCard key={i} item={it}/>)}
          </div>
        </div>
      </div>
    </section>
    <Footer/>
  </React.Fragment>;
}

Object.assign(window, { Button, PictoIcon, P, L, A, PHOTOS, Logo, Reveal, useReveal, UrgencyBar, Nav, Footer, Chip, ItemCard, FilterPage });
