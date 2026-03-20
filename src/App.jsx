import { useState, useEffect } from "react";

const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Fraunces:ital,wght@0,300;0,600;0,700;1,300;1,600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:        #F7F5F2;
      --bg2:       #FFFFFF;
      --surface:   #F0EDE8;
      --card:      #FFFFFF;
      --border:    #E8E3DC;
      --border2:   #D4CEC5;

      --blue:      #2563EB;
      --blue-soft: #EEF3FD;
      --blue-mid:  #BFCFFA;
      --violet:    #7C3AED;
      --violet-soft:#F3EFFE;
      --teal:      #0D9488;
      --teal-soft: #CCFBF1;
      --amber:     #D97706;
      --amber-soft:#FEF3C7;
      --rose:      #E11D48;
      --rose-soft: #FFE4E6;

      --text:      #1C1917;
      --text2:     #44403C;
      --muted:     #A8A29E;
      --white:     #FFFFFF;

      --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
      --shadow:    0 4px 16px rgba(0,0,0,0.07), 0 2px 6px rgba(0,0,0,0.04);
      --shadow-lg: 0 12px 40px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.06);
    }

    html { scroll-behavior: smooth; }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }

    @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
    @keyframes float  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    @keyframes bar-fill { from { width:0; } }
    @keyframes pulse-soft { 0%,100%{box-shadow:0 0 0 0 rgba(37,99,235,0.15)} 50%{box-shadow:0 0 0 8px rgba(37,99,235,0)} }

    .fade-up { animation: fadeUp 0.5s ease forwards; }
    .float   { animation: float 5s ease-in-out infinite; }

    .nav {
      position:fixed; top:0; left:0; right:0; z-index:100;
      display:flex; align-items:center; justify-content:space-between;
      padding:0 2.5rem; height:68px;
      background:rgba(247,245,242,0.93); backdrop-filter:blur(16px);
      border-bottom:1px solid var(--border);
    }
    .nav-logo { font-family:'Fraunces',serif; font-weight:700; font-size:1.35rem; color:var(--text); cursor:pointer; letter-spacing:-0.02em; }
    .nav-logo span { color:var(--blue); }
    .nav-links { display:flex; gap:0.125rem; }
    .nav-btn { background:none; border:none; color:var(--text2); cursor:pointer; font-family:'Plus Jakarta Sans',sans-serif; font-size:0.875rem; font-weight:500; padding:0.5rem 1rem; border-radius:8px; transition:all 0.18s; }
    .nav-btn:hover { background:var(--surface); color:var(--text); }
    .nav-cta { background:var(--blue); border:none; color:#fff; cursor:pointer; font-family:'Plus Jakarta Sans',sans-serif; font-size:0.875rem; font-weight:600; padding:0.55rem 1.4rem; border-radius:10px; transition:all 0.2s; box-shadow:0 2px 8px rgba(37,99,235,0.28); }
    .nav-cta:hover { background:#1d4ed8; transform:translateY(-1px); }

    .btn-primary { background:var(--blue); border:none; color:#fff; cursor:pointer; font-family:'Plus Jakarta Sans',sans-serif; font-weight:700; font-size:0.95rem; padding:0.85rem 2rem; border-radius:12px; transition:all 0.2s; box-shadow:0 2px 10px rgba(37,99,235,0.28); }
    .btn-primary:hover { background:#1d4ed8; transform:translateY(-2px); box-shadow:0 6px 20px rgba(37,99,235,0.35); }
    .btn-ghost { background:var(--white); border:1.5px solid var(--border2); color:var(--text2); cursor:pointer; font-family:'Plus Jakarta Sans',sans-serif; font-weight:600; font-size:0.9rem; padding:0.8rem 1.75rem; border-radius:12px; transition:all 0.2s; box-shadow:var(--shadow-sm); }
    .btn-ghost:hover { border-color:var(--blue); color:var(--blue); background:var(--blue-soft); }

    .card { background:var(--card); border:1px solid var(--border); border-radius:18px; padding:1.5rem; box-shadow:var(--shadow-sm); transition:all 0.25s; }
    .card:hover { box-shadow:var(--shadow); transform:translateY(-2px); }

    .badge { display:inline-flex; align-items:center; gap:0.35rem; padding:0.3rem 0.85rem; border-radius:100px; font-size:0.72rem; font-weight:700; letter-spacing:0.04em; text-transform:uppercase; }
    .badge-blue   { background:var(--blue-soft);   color:var(--blue);   border:1px solid var(--blue-mid); }
    .badge-violet { background:var(--violet-soft);  color:var(--violet); border:1px solid #c4b5fd; }
    .badge-teal   { background:var(--teal-soft);    color:var(--teal);   border:1px solid #99f6e4; }
    .badge-amber  { background:var(--amber-soft);   color:var(--amber);  border:1px solid #fcd34d; }
    .badge-rose   { background:var(--rose-soft);    color:var(--rose);   border:1px solid #fda4af; }

    .progress-track { background:var(--surface); border-radius:100px; overflow:hidden; }
    .progress-fill  { height:100%; border-radius:100px; background:linear-gradient(90deg,var(--blue),#60a5fa); animation:bar-fill 1.2s cubic-bezier(0.4,0,0.2,1) forwards; }

    .sidebar { position:fixed; left:0; top:68px; bottom:0; width:232px; background:var(--bg2); border-right:1px solid var(--border); display:flex; flex-direction:column; padding:1.25rem 0.875rem; gap:0.2rem; z-index:50; }
    .sidebar-section { font-size:0.68rem; font-weight:700; color:var(--muted); letter-spacing:0.1em; text-transform:uppercase; padding:0 0.75rem; margin:0.75rem 0 0.35rem; }
    .sidebar-item { display:flex; align-items:center; gap:0.75rem; padding:0.65rem 0.875rem; border-radius:10px; cursor:pointer; font-size:0.875rem; font-weight:500; color:var(--text2); transition:all 0.18s; border:none; background:none; width:100%; text-align:left; }
    .sidebar-item:hover { background:var(--surface); color:var(--text); }
    .sidebar-item.active { background:var(--blue-soft); color:var(--blue); font-weight:600; }

    .main { margin-left:232px; margin-top:68px; padding:2.5rem; min-height:calc(100vh - 68px); background:var(--bg); }

    .stats-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:1rem; }
    .stat-card { background:var(--card); border:1px solid var(--border); border-radius:16px; padding:1.25rem 1.5rem; box-shadow:var(--shadow-sm); }
    .stat-val { font-family:'Fraunces',serif; font-size:2rem; font-weight:700; letter-spacing:-0.03em; }
    .stat-lbl { color:var(--muted); font-size:0.8rem; margin-top:0.2rem; font-weight:500; }

    .section-title { font-family:'Fraunces',serif; font-size:1.1rem; font-weight:600; color:var(--text); margin-bottom:1.25rem; letter-spacing:-0.02em; }

    .mod-card { background:var(--card); border:1px solid var(--border); border-radius:18px; padding:1.5rem; cursor:pointer; transition:all 0.25s; position:relative; overflow:hidden; box-shadow:var(--shadow-sm); }
    .mod-card:hover { box-shadow:var(--shadow); transform:translateY(-3px); border-color:var(--border2); }

    .choice-btn { width:100%; padding:1rem 1.25rem; border-radius:12px; border:1.5px solid var(--border); background:var(--bg2); color:var(--text2); cursor:pointer; text-align:left; font-family:'Plus Jakarta Sans',sans-serif; font-size:0.9rem; font-weight:500; transition:all 0.18s; margin-bottom:0.6rem; box-shadow:var(--shadow-sm); }
    .choice-btn:hover { border-color:var(--blue); background:var(--blue-soft); color:var(--blue); }
    .choice-btn.correct { border-color:var(--teal); background:var(--teal-soft); color:var(--teal); font-weight:600; }
    .choice-btn.wrong   { border-color:var(--rose); background:var(--rose-soft); color:var(--rose); }

    .lb-row { display:flex; align-items:center; gap:1rem; padding:0.75rem 0.875rem; border-radius:10px; transition:background 0.15s; }
    .lb-row:hover { background:var(--surface); }

    .tab-bar { display:flex; gap:0.2rem; background:var(--surface); border-radius:10px; padding:0.25rem; }
    .tab { flex:1; text-align:center; padding:0.5rem 0.875rem; border-radius:8px; font-size:0.8rem; font-weight:600; cursor:pointer; transition:all 0.18s; font-family:'Plus Jakarta Sans',sans-serif; border:none; background:none; color:var(--muted); }
    .tab.active { background:var(--white); color:var(--text); box-shadow:var(--shadow-sm); }

    .ex-card { background:var(--card); border:1px solid var(--border); border-radius:22px; padding:2.5rem; text-align:center; max-width:620px; margin:0 auto; box-shadow:var(--shadow); }

    @media (max-width:1024px) {
      .sidebar { display:none; }
      .main { margin-left:0 !important; padding:1.25rem; }
      .stats-grid { grid-template-columns:repeat(2,1fr); }
    }

    @media (max-width:768px) {
      .nav { padding:0 1.25rem; }
      .nav-links { display:none; }
      .stats-grid { grid-template-columns:repeat(2,1fr); gap:0.75rem; }
      .main { padding:1rem; }
    }

    @media (max-width:600px) {
      .stats-grid { grid-template-columns:1fr 1fr; gap:0.625rem; }
      .stat-val { font-size:1.5rem !important; }
    }

    /* Mobile bottom nav */
    .mobile-nav {
      display: none;
      position: fixed; bottom: 0; left: 0; right: 0; z-index: 100;
      background: var(--bg2); border-top: 1px solid var(--border);
      padding: 0.5rem 0.25rem;
      padding-bottom: calc(0.5rem + env(safe-area-inset-bottom));
    }
    .mobile-nav-inner {
      display: flex; justify-content: space-around; align-items: center;
    }
    .mobile-nav-btn {
      display: flex; flex-direction: column; align-items: center; gap: 0.25rem;
      background: none; border: none; cursor: pointer; padding: 0.4rem 0.75rem;
      border-radius: 10px; transition: all 0.18s; color: var(--muted); min-width: 56px;
    }
    .mobile-nav-btn.active { color: var(--blue); background: var(--blue-soft); }
    .mobile-nav-btn span { font-size: 0.6rem; font-weight: 600; font-family: 'Plus Jakarta Sans', sans-serif; }

    @media (max-width:1024px) {
      .mobile-nav { display: block; }
      .main { padding-bottom: 80px !important; }
    }

    /* Hero responsive */
    @media (max-width:900px) {
      .hero-inner { flex-direction: column !important; padding: 2rem 1.5rem !important; gap: 2rem !important; text-align: center; }
      .hero-visual { display: none !important; }
      .hero-stats { justify-content: center !important; }
      .hero-btns { justify-content: center !important; }
    }

    /* Grid responsive */
    @media (max-width:768px) {
      .two-col-grid { grid-template-columns: 1fr !important; }
      .five-col-grid { grid-template-columns: repeat(2,1fr) !important; }
      .three-col-grid { grid-template-columns: 1fr !important; }
      .pricing-grid { flex-direction: column !important; }
      .profile-header { flex-direction: column !important; align-items: flex-start !important; }
      .skills-grid { grid-template-columns: repeat(3,1fr) !important; }
      .badges-grid { grid-template-columns: repeat(3,1fr) !important; }
      .lb-competition-grid { grid-template-columns: 1fr !important; }
    }

    @media (max-width:480px) {
      .five-col-grid { grid-template-columns: repeat(2,1fr) !important; }
      .skills-grid { grid-template-columns: repeat(2,1fr) !important; }
      .ex-card { padding: 1.5rem 1.25rem !important; }
      h1 { font-size: 2rem !important; }
    }
  `}</style>
);

const Icon = ({ name, size=18, color="currentColor" }) => {
  const p = {
    brain:"M12 2C9.8 2 8 3.8 8 6c0 .7.2 1.3.5 1.9C7 8.5 6 9.8 6 11.3c0 .6.2 1.2.5 1.7C5.6 13.6 5 14.7 5 16c0 2.2 1.8 4 4 4h6c2.2 0 4-1.8 4-4 0-1.3-.6-2.4-1.5-3C17.8 12.5 18 12 18 11.3c0-1.5-1-2.8-2.5-3.4.3-.6.5-1.2.5-1.9 0-2.2-1.8-4-4-4z",
    home:"M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    zap:"M13 10V3L4 14h7v7l9-11h-7z",
    trophy:"M8 21v-2m8 2v-2M4 7h16M9 3h6M5 7c0 5 2 9 7 9s7-4 7-9M5 7H3m18 0h-2",
    user:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    star:"M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
    check:"M5 13l4 4L19 7",
    target:"M12 22a10 10 0 100-20 10 10 0 000 20zm0-14a4 4 0 100 8 4 4 0 000-8zm0 2a2 2 0 110 4 2 2 0 010-4z",
    flame:"M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z",
    book:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
    settings:"M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={p[name]||p.brain}/></svg>;
};

const Navbar = ({ setPage, isApp }) => (
  <nav className="nav">
    <div className="nav-logo" onClick={() => setPage("landing")}>KLN <span>Mind</span> OS</div>
    {!isApp ? (
      <>
        <div className="nav-links">{["Fonctionnalités","Modules","Tarifs"].map(l=><button key={l} className="nav-btn">{l}</button>)}</div>
        <button className="nav-cta" onClick={() => setPage("dashboard")}>Commencer gratuitement</button>
      </>
    ) : (
      <div style={{display:"flex",alignItems:"center",gap:"1.25rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:"0.5rem",background:"var(--blue-soft)",padding:"0.4rem 0.875rem",borderRadius:10,border:"1px solid var(--blue-mid)"}}>
          <span style={{fontSize:"0.72rem",color:"var(--muted)",fontWeight:600}}>Score</span>
          <span style={{fontFamily:"Fraunces,serif",fontWeight:700,color:"var(--blue)",fontSize:"1rem"}}>742</span>
        </div>
        <div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,#2563EB,#7C3AED)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",boxShadow:"0 2px 8px rgba(37,99,235,0.3)"}}>
          <span style={{color:"#fff",fontWeight:700,fontSize:"0.8rem"}}>KL</span>
        </div>
      </div>
    )}
  </nav>
);

const Sidebar = ({ sub, setSub }) => {
  const nav = [
    {id:"dashboard",icon:"home",label:"Tableau de Bord"},
    {id:"modules",icon:"brain",label:"Modules"},
    {id:"exercise",icon:"zap",label:"Exercice du Jour"},
    {id:"competition",icon:"trophy",label:"Compétitions"},
  ];
  const acct = [
    {id:"profile",icon:"user",label:"Mon Profil"},
    {id:"settings",icon:"settings",label:"Paramètres"},
  ];
  return (
    <aside className="sidebar">
      <div style={{padding:"0.5rem 0.875rem 1rem",borderBottom:"1px solid var(--border)",marginBottom:"0.5rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:"0.75rem"}}>
          <div style={{width:38,height:38,borderRadius:10,background:"linear-gradient(135deg,#2563EB,#7C3AED)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{color:"#fff",fontWeight:800,fontSize:"0.85rem",fontFamily:"Fraunces,serif"}}>K</span>
          </div>
          <div>
            <div style={{fontSize:"0.875rem",fontWeight:700,color:"var(--text)"}}>Kader L.</div>
            <div style={{fontSize:"0.72rem",color:"var(--muted)"}}>Niveau Avancé 🔥</div>
          </div>
        </div>
      </div>
      <div className="sidebar-section">Navigation</div>
      {nav.map(it=><button key={it.id} className={`sidebar-item ${sub===it.id?"active":""}`} onClick={()=>setSub(it.id)}><Icon name={it.icon} size={16}/>{it.label}</button>)}
      <div className="sidebar-section">Compte</div>
      {acct.map(it=><button key={it.id} className={`sidebar-item ${sub===it.id?"active":""}`} onClick={()=>setSub(it.id)}><Icon name={it.icon} size={16}/>{it.label}</button>)}
      <div style={{flex:1}}/>
      <div style={{padding:"1rem",background:"linear-gradient(135deg,var(--blue-soft),var(--violet-soft))",borderRadius:14,border:"1px solid var(--blue-mid)"}}>
        <div style={{fontSize:"0.8rem",fontWeight:700,color:"var(--blue)",marginBottom:"0.35rem"}}>✨ Passer Premium</div>
        <div style={{fontSize:"0.75rem",color:"var(--text2)",lineHeight:1.5,marginBottom:"0.75rem"}}>Tous les modules + compétitions</div>
        <button className="btn-primary" style={{width:"100%",padding:"0.5rem",fontSize:"0.78rem"}}>Essai 14 jours</button>
      </div>
    </aside>
  );
};

const BrainScore = ({ score=742, size=200 }) => {
  const pct=score/1000, r=(size/2)*0.76, circ=2*Math.PI*r, cx=size/2, cy=size/2;
  const metrics=[
    {label:"Mémoire",val:84,color:"#2563EB"},
    {label:"Logique",val:76,color:"#7C3AED"},
    {label:"Concentration",val:91,color:"#0D9488"},
    {label:"Vitesse",val:68,color:"#D97706"},
    {label:"Créativité",val:79,color:"#E11D48"},
  ];
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"1.25rem"}}>
      <div style={{position:"relative",width:size,height:size}}>
        <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--surface)" strokeWidth={size*0.052}/>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="url(#sg)" strokeWidth={size*0.052} strokeDasharray={`${pct*circ} ${circ-pct*circ}`} strokeLinecap="round"/>
          <defs><linearGradient id="sg" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#2563EB"/><stop offset="100%" stopColor="#0D9488"/></linearGradient></defs>
        </svg>
        <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
          <div style={{fontSize:"0.6rem",color:"var(--muted)",letterSpacing:"0.12em",textTransform:"uppercase",fontWeight:600}}>Score</div>
          <div style={{fontFamily:"Fraunces,serif",fontWeight:700,fontSize:size>190?"2.5rem":"2rem",color:"var(--text)",lineHeight:1,letterSpacing:"-0.04em"}}>{score}</div>
          <div style={{fontSize:"0.68rem",color:"var(--blue)",fontWeight:700,marginTop:"0.15rem"}}>/1000</div>
        </div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:"0.45rem",width:"100%"}}>
        {metrics.map(m=>(
          <div key={m.label} style={{display:"flex",alignItems:"center",gap:"0.65rem"}}>
            <div style={{fontSize:"0.68rem",color:"var(--muted)",width:90,textAlign:"right",fontWeight:500}}>{m.label}</div>
            <div className="progress-track" style={{flex:1,height:5}}>
              <div className="progress-fill" style={{width:`${m.val}%`,background:`linear-gradient(90deg,${m.color},${m.color}88)`}}/>
            </div>
            <div style={{fontSize:"0.68rem",color:"var(--text)",fontWeight:700,width:24}}>{m.val}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Landing = ({ setPage }) => {
  const features=[
    {icon:"brain",color:"#2563EB",bg:"var(--blue-soft)",title:"Test Cognitif",desc:"Évaluez vos 5 capacités cérébrales et obtenez votre Score Cerveau en 10 minutes."},
    {icon:"zap",color:"#7C3AED",bg:"var(--violet-soft)",title:"Entraînement IA",desc:"5 modules adaptés à votre niveau : Mémoire, Lecture, Concentration, Logique, Créativité."},
    {icon:"trophy",color:"#D97706",bg:"var(--amber-soft)",title:"Sport Intellectuel",desc:"Affrontez d'autres apprenants en temps réel et montez dans le classement mondial."},
    {icon:"star",color:"#0D9488",bg:"var(--teal-soft)",title:"Gamification",desc:"Badges, streaks, défis quotidiens — apprendre devient aussi addictif qu'un jeu."},
  ];
  const mods=[
    {n:"M1",name:"Mémoire",color:"#2563EB",bg:"var(--blue-soft)",icon:"brain"},
    {n:"M2",name:"Lecture",color:"#7C3AED",bg:"var(--violet-soft)",icon:"book"},
    {n:"M3",name:"Concentration",color:"#0D9488",bg:"var(--teal-soft)",icon:"target"},
    {n:"M4",name:"Logique",color:"#D97706",bg:"var(--amber-soft)",icon:"zap"},
    {n:"M5",name:"Créativité",color:"#E11D48",bg:"var(--rose-soft)",icon:"flame"},
  ];
  return (
    <div style={{paddingTop:68}}>
      {/* HERO */}
      <section style={{minHeight:"calc(100vh - 68px)",display:"flex",alignItems:"center",padding:"4rem 5rem",gap:"5rem",maxWidth:1280,margin:"0 auto"}} className="hero-inner">
        <div style={{flex:1,animation:"fadeUp 0.7s ease forwards"}}>
          <div className="badge badge-blue" style={{marginBottom:"1.75rem"}}>🧠 Plateforme Cognitive #1</div>
          <h1 style={{fontFamily:"Fraunces,serif",fontSize:"clamp(2.2rem,5vw,4rem)",fontWeight:700,lineHeight:1.1,letterSpacing:"-0.03em",color:"var(--text)",marginBottom:"1.5rem"}}>
            Entraînez votre<br/><em style={{color:"var(--blue)",fontStyle:"italic"}}>cerveau</em> comme<br/>un athlète.
          </h1>
          <p style={{fontSize:"1.05rem",color:"var(--text2)",lineHeight:1.75,marginBottom:"2.5rem",maxWidth:460}}>
            KLN Mind OS est la première plateforme d'entraînement cognitif gamifiée. Mémorisez mieux, pensez plus vite, concentrez-vous plus longtemps.
          </p>
          <div style={{display:"flex",gap:"0.875rem",flexWrap:"wrap",marginBottom:"3rem"}} className="hero-btns">
            <button className="btn-primary" style={{fontSize:"1rem",padding:"1rem 2.25rem"}} onClick={()=>setPage("dashboard")}>Tester mon cerveau →</button>
            <button className="btn-ghost" style={{fontSize:"0.95rem"}}>Voir la démo</button>
          </div>
          <div style={{display:"flex",gap:"2.5rem",flexWrap:"wrap"}} className="hero-stats">
            {[{v:"10K+",l:"Utilisateurs"},{v:"98%",l:"Satisfaction"},{v:"42%",l:"↑ Mémoire/30j"},{v:"5",l:"Modules"}].map(s=>(
              <div key={s.l}>
                <div style={{fontFamily:"Fraunces,serif",fontWeight:700,fontSize:"1.5rem",color:"var(--text)",letterSpacing:"-0.03em"}}>{s.v}</div>
                <div style={{fontSize:"0.75rem",color:"var(--muted)",fontWeight:500}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="float hero-visual" style={{flex:"0 0 360px",display:"flex",justifyContent:"center"}}>
          <div style={{background:"var(--card)",borderRadius:28,padding:"2.25rem",boxShadow:"0 20px 60px rgba(0,0,0,0.09), 0 4px 16px rgba(0,0,0,0.05)",border:"1px solid var(--border)"}}>
            <BrainScore score={742} size={210}/>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{padding:"clamp(3rem,8vw,6rem) clamp(1.25rem,5vw,5rem)",background:"var(--bg2)",borderTop:"1px solid var(--border)"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:"3.5rem"}}>
            <div className="badge badge-violet" style={{marginBottom:"1rem"}}>Fonctionnalités</div>
            <h2 style={{fontFamily:"Fraunces,serif",fontSize:"2.2rem",fontWeight:700,letterSpacing:"-0.03em",marginBottom:"0.875rem"}}>Tout pour votre cerveau</h2>
            <p style={{color:"var(--text2)",maxWidth:460,margin:"0 auto",lineHeight:1.7}}>Une suite complète d'outils pour maximiser vos capacités cognitives.</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:"1.25rem"}}>
            {features.map(f=>(
              <div key={f.title} className="card" style={{padding:"2rem 1.5rem"}}>
                <div style={{width:50,height:50,borderRadius:14,background:f.bg,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:"1.25rem"}}><Icon name={f.icon} size={22} color={f.color}/></div>
                <h3 style={{fontFamily:"Fraunces,serif",fontSize:"1rem",fontWeight:600,color:"var(--text)",marginBottom:"0.6rem",letterSpacing:"-0.02em"}}>{f.title}</h3>
                <p style={{color:"var(--text2)",fontSize:"0.85rem",lineHeight:1.65}}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section style={{padding:"clamp(3rem,8vw,6rem) clamp(1.25rem,5vw,5rem)"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{marginBottom:"2.5rem"}}>
            <div className="badge badge-teal" style={{marginBottom:"1rem"}}>Modules</div>
            <h2 style={{fontFamily:"Fraunces,serif",fontSize:"2rem",fontWeight:700,letterSpacing:"-0.03em"}}>5 modules d'entraînement</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:"1rem"}} className="five-col-grid">
            {mods.map(m=>(
              <div key={m.n} className="card" style={{textAlign:"center",padding:"1.75rem 1rem",cursor:"pointer"}}>
                <div style={{width:48,height:48,borderRadius:14,background:m.bg,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 1rem"}}><Icon name={m.icon} size={22} color={m.color}/></div>
                <div style={{fontSize:"0.62rem",fontWeight:700,color:m.color,letterSpacing:"0.1em",marginBottom:"0.35rem"}}>{m.n}</div>
                <div style={{fontFamily:"Fraunces,serif",fontWeight:600,color:"var(--text)",fontSize:"0.9rem"}}>{m.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section style={{padding:"clamp(3rem,8vw,6rem) clamp(1.25rem,5vw,5rem)",background:"var(--bg2)",borderTop:"1px solid var(--border)"}}>
        <div style={{maxWidth:700,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:"3rem"}}>
            <div className="badge badge-amber" style={{marginBottom:"1rem"}}>Tarifs</div>
            <h2 style={{fontFamily:"Fraunces,serif",fontSize:"2rem",fontWeight:700,letterSpacing:"-0.03em"}}>Simple et transparent</h2>
          </div>
          <div style={{display:"flex",gap:"1.25rem",flexWrap:"wrap",justifyContent:"center"}}>
            {[
              {name:"Gratuit",price:"0€",sub:"pour toujours",items:["Test cerveau","3 exercices/jour","Tableau de bord","Classement général"],cta:"Commencer"},
              {name:"Premium",price:"7€/mois",sub:"ou 60€/an",items:["Tout du Gratuit","5 modules complets","Statistiques avancées","Compétitions illimitées","Bibliothèque complète"],cta:"Essai 14 jours",featured:true},
            ].map(p=>(
              <div key={p.name} className="card" style={{flex:"1 1 270px",padding:"2rem",border:p.featured?"1.5px solid var(--blue)":"1px solid var(--border)",position:"relative",animation:p.featured?"pulse-soft 3s ease-in-out infinite":"none"}}>
                {p.featured && <div style={{position:"absolute",top:-13,left:"50%",transform:"translateX(-50%)",background:"var(--blue)",padding:"0.3rem 1rem",borderRadius:100,fontSize:"0.7rem",fontWeight:700,color:"#fff",whiteSpace:"nowrap",boxShadow:"0 2px 8px rgba(37,99,235,0.3)"}}>⭐ Recommandé</div>}
                <div style={{color:"var(--muted)",fontSize:"0.8rem",fontWeight:600,marginBottom:"0.4rem"}}>{p.name}</div>
                <div style={{fontFamily:"Fraunces,serif",fontWeight:700,fontSize:"2rem",color:"var(--text)",letterSpacing:"-0.04em",marginBottom:"0.2rem"}}>{p.price}</div>
                <div style={{color:"var(--muted)",fontSize:"0.78rem",marginBottom:"1.5rem"}}>{p.sub}</div>
                {p.items.map(it=><div key={it} style={{display:"flex",alignItems:"center",gap:"0.5rem",marginBottom:"0.55rem",fontSize:"0.85rem",color:"var(--text2)"}}><Icon name="check" size={13} color="var(--teal)"/>{it}</div>)}
                <button className={p.featured?"btn-primary":"btn-ghost"} style={{width:"100%",marginTop:"1.5rem"}} onClick={()=>setPage("dashboard")}>{p.cta}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer style={{padding:"2rem 5rem",borderTop:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem"}}>
        <div style={{fontFamily:"Fraunces,serif",fontWeight:700,fontSize:"1.1rem"}}>KLN <span style={{color:"var(--blue)"}}>Mind</span> OS</div>
        <div style={{color:"var(--muted)",fontSize:"0.8rem"}}>© 2026 KLN Mind Academy. Tous droits réservés.</div>
      </footer>
    </div>
  );
};

const WeekChart = () => {
  const days=["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"], vals=[65,80,72,90,85,95,74], max=Math.max(...vals);
  return (
    <div style={{display:"flex",alignItems:"flex-end",gap:"0.625rem",height:110}}>
      {days.map((d,i)=>(
        <div key={d} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"0.4rem",height:"100%"}}>
          <div style={{flex:1,width:"100%",display:"flex",alignItems:"flex-end"}}>
            <div style={{width:"100%",height:`${(vals[i]/max)*100}%`,background:i===5?"linear-gradient(180deg,#2563EB,#60a5fa)":"var(--blue-soft)",borderRadius:"6px 6px 0 0",border:`1px solid ${i===5?"var(--blue-mid)":"var(--border)"}`,position:"relative",transition:"height 1s ease"}}>
              {i===5 && <div style={{position:"absolute",top:-22,left:"50%",transform:"translateX(-50%)",fontSize:"0.65rem",color:"var(--blue)",fontWeight:700,whiteSpace:"nowrap"}}>{vals[i]}</div>}
            </div>
          </div>
          <div style={{fontSize:"0.68rem",color:"var(--muted)",fontWeight:500}}>{d}</div>
        </div>
      ))}
    </div>
  );
};

const Dashboard = ({ setSub }) => {
  const stats=[
    {val:"742",lbl:"Score Cerveau",color:"var(--blue)",icon:"brain",delta:"+12 ce mois",dc:"var(--teal)"},
    {val:"18",lbl:"Streak",color:"var(--amber)",icon:"flame",delta:"🔥 Record !",dc:"var(--amber)"},
    {val:"2 340",lbl:"Points XP",color:"var(--violet)",icon:"star",delta:"+180 cette semaine",dc:"var(--teal)"},
    {val:"#127",lbl:"Classement",color:"var(--blue)",icon:"trophy",delta:"↑ 43 places",dc:"var(--teal)"},
  ];
  const challenges=[
    {title:"Mémoriser 15 mots",module:"Mémoire",xp:50,done:true},
    {title:"Lire 400 mots/min",module:"Lecture Rapide",xp:75,done:false},
    {title:"30min Deep Focus",module:"Concentration",xp:100,done:false},
  ];
  return (
    <div style={{animation:"fadeUp 0.45s ease forwards"}}>
      <div style={{marginBottom:"2rem"}}>
        <h1 style={{fontFamily:"Fraunces,serif",fontSize:"1.85rem",fontWeight:700,letterSpacing:"-0.03em"}}>Bonjour, Kader 👋</h1>
        <p style={{color:"var(--text2)",marginTop:"0.3rem",fontSize:"0.9rem"}}>Continuez sur votre lancée — encore 2 défis aujourd'hui !</p>
      </div>
      <div className="stats-grid" style={{marginBottom:"1.75rem"}}>
        {stats.map(s=>(
          <div key={s.lbl} className="stat-card">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div><div className="stat-val" style={{color:s.color}}>{s.val}</div><div className="stat-lbl">{s.lbl}</div></div>
              <div style={{width:38,height:38,borderRadius:10,background:"var(--surface)",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name={s.icon} size={16} color={s.color}/></div>
            </div>
            <div style={{marginTop:"0.75rem",fontSize:"0.75rem",fontWeight:600,color:s.dc}}>{s.delta}</div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem"}} className="two-col-grid">
        <div className="card">
          <div className="section-title">Score Cerveau</div>
          <div style={{display:"flex",justifyContent:"center",padding:"0.75rem 0 1rem"}}><BrainScore score={742} size={195}/></div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"0.75rem",background:"var(--surface)",borderRadius:10}}>
            <span style={{fontSize:"0.8rem",color:"var(--text2)"}}>Niveau : <strong style={{color:"var(--amber)"}}>Avancé</strong></span>
            <span style={{fontSize:"0.75rem",color:"var(--muted)"}}>800 pts → Expert</span>
          </div>
          <div className="progress-track" style={{height:5,marginTop:"0.5rem"}}><div className="progress-fill" style={{width:"74.2%"}}/></div>
        </div>
        <div className="card">
          <div className="section-title">Défis du Jour</div>
          <div style={{display:"flex",flexDirection:"column",gap:"0.7rem",marginBottom:"1.25rem"}}>
            {challenges.map(c=>(
              <div key={c.title} style={{display:"flex",alignItems:"center",gap:"0.875rem",padding:"0.875rem",borderRadius:12,background:c.done?"var(--teal-soft)":"var(--bg)",border:`1px solid ${c.done?"#99f6e4":"var(--border)"}`}}>
                <div style={{width:26,height:26,borderRadius:"50%",background:c.done?"rgba(13,148,136,0.15)":"var(--surface)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  {c.done?<Icon name="check" size={13} color="var(--teal)"/>:<div style={{width:9,height:9,borderRadius:"50%",border:"2px solid var(--muted)"}}/>}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:"0.85rem",color:c.done?"var(--muted)":"var(--text)",textDecoration:c.done?"line-through":"none",fontWeight:500}}>{c.title}</div>
                  <div style={{fontSize:"0.72rem",color:"var(--muted)",marginTop:"0.1rem"}}>{c.module}</div>
                </div>
                <div className="badge badge-amber" style={{fontSize:"0.68rem"}}>+{c.xp} XP</div>
              </div>
            ))}
          </div>
          <button className="btn-primary" style={{width:"100%",fontSize:"0.875rem",padding:"0.8rem"}} onClick={()=>setSub("exercise")}>Commencer l'entraînement →</button>
        </div>
        <div className="card" style={{gridColumn:"1 / -1"}}>
          <div className="section-title">Progression hebdomadaire</div>
          <WeekChart/>
        </div>
      </div>
    </div>
  );
};

const ModulesPage = ({ setSub, setActiveModule }) => {
  const mods=[
    {id:"memory",n:"M1",name:"Mémoire",color:"#2563EB",bg:"var(--blue-soft)",icon:"brain",badge:"badge-blue",level:"Avancé",xp:1240,desc:"Entraînez votre mémoire à court et long terme avec des techniques scientifiquement prouvées.",exercises:["Mémorisation de listes","Palais de mémoire","Mémorisation d'images","Séquences"]},
    {id:"reading",n:"M2",name:"Lecture Rapide",color:"#7C3AED",bg:"var(--violet-soft)",icon:"book",badge:"badge-violet",level:"Intermédiaire",xp:870,desc:"Triplez votre vitesse de lecture tout en maintenant une compréhension maximale.",exercises:["Vitesse de lecture","Champ visuel","Sans subvocalisation","Compréhension"]},
    {id:"focus",n:"M3",name:"Concentration",color:"#0D9488",bg:"var(--teal-soft)",icon:"target",badge:"badge-teal",level:"Expert",xp:2100,desc:"Développez une concentration d'acier dans n'importe quel environnement.",exercises:["Focus Timer","Deep Focus","Anti-distractions","Attention sélective"]},
    {id:"logic",n:"M4",name:"Logique",color:"#D97706",bg:"var(--amber-soft)",icon:"zap",badge:"badge-amber",level:"Avancé",xp:1580,desc:"Aiguisez votre pensée analytique pour résoudre des problèmes complexes.",exercises:["Puzzles logiques","Suites numériques","Raisonnement déductif","Analyse"]},
    {id:"creativity",n:"M5",name:"Créativité",color:"#E11D48",bg:"var(--rose-soft)",icon:"flame",badge:"badge-rose",level:"Débutant",xp:320,desc:"Libérez votre potentiel créatif et développez une pensée originale.",exercises:["Association d'idées","Pensée latérale","Défis créatifs","Mind mapping"]},
  ];
  return (
    <div style={{animation:"fadeUp 0.45s ease forwards"}}>
      <div style={{marginBottom:"2rem"}}>
        <h1 style={{fontFamily:"Fraunces,serif",fontSize:"1.85rem",fontWeight:700,letterSpacing:"-0.03em"}}>Modules d'Entraînement</h1>
        <p style={{color:"var(--text2)",marginTop:"0.3rem",fontSize:"0.9rem"}}>Choisissez votre domaine d'entraînement cognitif.</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:"1.25rem"}}>
        {mods.map(m=>(
          <div key={m.id} className="mod-card">
            <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:m.color,borderRadius:"18px 18px 0 0"}}/>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"1rem"}}>
              <div style={{display:"flex",alignItems:"center",gap:"0.75rem"}}>
                <div style={{width:44,height:44,borderRadius:12,background:m.bg,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name={m.icon} size={20} color={m.color}/></div>
                <div>
                  <div style={{fontSize:"0.62rem",color:m.color,fontWeight:700,letterSpacing:"0.08em"}}>{m.n}</div>
                  <div style={{fontFamily:"Fraunces,serif",fontWeight:600,color:"var(--text)",fontSize:"1rem",letterSpacing:"-0.02em"}}>{m.name}</div>
                </div>
              </div>
              <div className={`badge ${m.badge}`} style={{fontSize:"0.65rem"}}>{m.level}</div>
            </div>
            <p style={{fontSize:"0.85rem",color:"var(--text2)",lineHeight:1.65,marginBottom:"1rem"}}>{m.desc}</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:"0.35rem",marginBottom:"1.25rem"}}>
              {m.exercises.slice(0,3).map(e=><span key={e} style={{background:"var(--surface)",color:"var(--text2)",fontSize:"0.7rem",padding:"0.25rem 0.6rem",borderRadius:6,fontWeight:500}}>{e}</span>)}
            </div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{fontSize:"0.75rem",color:"var(--muted)"}}><span style={{color:"var(--amber)",fontWeight:700}}>{m.xp.toLocaleString()}</span> XP</div>
              <button className="btn-primary" style={{padding:"0.5rem 1.25rem",fontSize:"0.82rem"}} onClick={()=>{setActiveModule(m);setSub("exercise");}}>Entraîner →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ExercisePage = ({ module }) => {
  const [phase,setPhase]=useState("intro");
  const [selected,setSelected]=useState(null);
  const [timeLeft,setTimeLeft]=useState(30);
  const [score,setScore]=useState(0);
  const [qIdx,setQIdx]=useState(0);
  const questions=[
    {q:"Complétez la suite : 2, 4, 8, 16, ___",options:["24","30","32","36"],answer:2},
    {q:"Mémorisez : CHAT · LUNE · ARBRE · FÊTE. 3ème mot ?",options:["LUNE","ARBRE","CHAT","FÊTE"],answer:1},
    {q:"« Je n'ai ni frère ni sœur, mais le père de cet homme est le fils de mon père. » Qui est-il ?",options:["Son fils","Lui-même","Son neveu","Son cousin"],answer:1},
  ];
  const q=questions[qIdx];
  useEffect(()=>{
    if(phase!=="question") return;
    if(timeLeft<=0){setPhase("result");return;}
    const t=setTimeout(()=>setTimeLeft(tl=>tl-1),1000);
    return()=>clearTimeout(t);
  },[timeLeft,phase]);
  const handleAnswer=(idx)=>{
    setSelected(idx);
    if(idx===q.answer) setScore(s=>s+100);
    setTimeout(()=>{
      if(qIdx<questions.length-1){setQIdx(i=>i+1);setSelected(null);setTimeLeft(30);}
      else setPhase("done");
    },1100);
  };
  const r=40,circ=2*Math.PI*r,pct=timeLeft/30;
  const tc=timeLeft>10?"var(--blue)":"var(--rose)";
  if(phase==="intro") return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"70vh",animation:"fadeUp 0.45s ease"}}>
      <div className="ex-card">
        <div style={{width:76,height:76,borderRadius:20,background:module?.bg||"var(--blue-soft)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 1.5rem"}}><Icon name={module?.icon||"brain"} size={34} color={module?.color||"var(--blue)"}/></div>
        <h2 style={{fontFamily:"Fraunces,serif",fontSize:"1.6rem",fontWeight:700,color:"var(--text)",letterSpacing:"-0.03em",marginBottom:"0.5rem"}}>{module?.name||"Exercice Cognitif"}</h2>
        <p style={{color:"var(--text2)",lineHeight:1.7,marginBottom:"2rem",fontSize:"0.9rem"}}>3 questions · 30 secondes · Jusqu'à 300 XP</p>
        <div style={{display:"flex",gap:"0.625rem",justifyContent:"center",flexWrap:"wrap",marginBottom:"2.25rem"}}>
          {["🧠 Concentration","⚡ Rapidité","🎯 Précision"].map(t=><div key={t} className="badge badge-blue">{t}</div>)}
        </div>
        <button className="btn-primary" style={{padding:"1rem 3rem",fontSize:"0.95rem"}} onClick={()=>setPhase("question")}>Commencer →</button>
      </div>
    </div>
  );
  if(phase==="done") return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"70vh",animation:"fadeUp 0.45s ease"}}>
      <div className="ex-card">
        <div style={{fontSize:"3.5rem",marginBottom:"1rem"}}>🏆</div>
        <h2 style={{fontFamily:"Fraunces,serif",fontSize:"2rem",fontWeight:700,letterSpacing:"-0.03em",marginBottom:"0.5rem"}}>Exercice terminé !</h2>
        <div style={{fontFamily:"Fraunces,serif",fontWeight:700,fontSize:"3rem",color:"var(--blue)",margin:"1rem 0",letterSpacing:"-0.04em"}}>{score} XP</div>
        <p style={{color:"var(--text2)",marginBottom:"2rem"}}>{score/100} bonne{score>100?"s":""} réponse{score>100?"s":""} sur 3</p>
        <div style={{display:"flex",gap:"0.875rem",justifyContent:"center"}}>
          <button className="btn-ghost" onClick={()=>{setPhase("intro");setQIdx(0);setScore(0);setTimeLeft(30);setSelected(null);}}>Recommencer</button>
          <button className="btn-primary">Module suivant →</button>
        </div>
      </div>
    </div>
  );
  return (
    <div style={{display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"2rem 0",animation:"fadeUp 0.4s ease"}}>
      <div style={{width:"100%",maxWidth:640}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.5rem"}}>
          <div style={{fontSize:"0.82rem",color:"var(--muted)",fontWeight:600}}>Question {qIdx+1} / {questions.length}</div>
          <div style={{display:"flex",gap:"0.4rem"}}>{questions.map((_,i)=><div key={i} style={{width:28,height:5,borderRadius:3,background:i<=qIdx?"var(--blue)":"var(--border)",opacity:i<qIdx?0.5:1,transition:"all 0.3s"}}/>)}</div>
          <div className="badge badge-amber">+100 XP</div>
        </div>
        <div className="ex-card">
          <div style={{display:"flex",justifyContent:"center",marginBottom:"2rem"}}>
            <div style={{position:"relative",display:"inline-flex",alignItems:"center",justifyContent:"center"}}>
              <svg width={96} height={96} style={{transform:"rotate(-90deg)"}}>
                <circle cx={48} cy={48} r={r} fill="none" stroke="var(--surface)" strokeWidth={6}/>
                <circle cx={48} cy={48} r={r} fill="none" stroke={tc} strokeWidth={6} strokeDasharray={`${pct*circ} ${circ}`} strokeLinecap="round" style={{transition:"stroke-dasharray 1s linear,stroke 0.3s"}}/>
              </svg>
              <span style={{position:"absolute",fontFamily:"Fraunces,serif",fontWeight:700,fontSize:"1.5rem",color:timeLeft>10?"var(--text)":"var(--rose)"}}>{timeLeft}</span>
            </div>
          </div>
          <h3 style={{fontSize:"1.05rem",color:"var(--text)",lineHeight:1.65,marginBottom:"2rem",fontWeight:500}}>{q.q}</h3>
          <div>
            {q.options.map((opt,idx)=>(
              <button key={idx} className={`choice-btn ${selected===null?"":idx===q.answer?"correct":selected===idx?"wrong":""}`} onClick={()=>selected===null&&handleAnswer(idx)} disabled={selected!==null}>
                <span style={{fontFamily:"Fraunces,serif",fontWeight:700,marginRight:"0.75rem",color:"var(--muted)"}}>{["A","B","C","D"][idx]}</span>{opt}
              </button>
            ))}
          </div>
        </div>
        <div style={{textAlign:"center",marginTop:"0.875rem",fontSize:"0.78rem",color:"var(--muted)"}}>Score : <strong style={{color:"var(--amber)"}}>{score} XP</strong></div>
      </div>
    </div>
  );
};

const CompetitionPage = () => {
  const [tab,setTab]=useState(0);
  const lb=[
    {rank:1,name:"Aminata D.",country:"🇸🇳",score:9840,medal:"🥇",level:"Expert"},
    {rank:2,name:"Carlos M.",country:"🇲🇦",score:9420,medal:"🥈",level:"Expert"},
    {rank:3,name:"Sophie L.",country:"🇫🇷",score:9100,medal:"🥉",level:"Expert"},
    {rank:4,name:"Kader L.",country:"🇩🇿",score:8740,medal:"",level:"Avancé",isMe:true},
    {rank:5,name:"Yuki T.",country:"🇯🇵",score:8520,medal:"",level:"Avancé"},
    {rank:6,name:"Mia R.",country:"🇧🇷",score:7990,medal:"",level:"Avancé"},
    {rank:7,name:"Omar B.",country:"🇪🇬",score:7650,medal:"",level:"Intermédiaire"},
  ];
  const upcoming=[
    {name:"Sprint Mémoire",desc:"30 mots en 2 minutes",date:"Aujourd'hui 20h",color:"#2563EB",bg:"var(--blue-soft)",icon:"brain",prize:"500 XP"},
    {name:"Calcul Mental Express",desc:"100 opérations en 5 min",date:"Demain 18h",color:"#D97706",bg:"var(--amber-soft)",icon:"zap",prize:"750 XP"},
    {name:"Championnat Logique",desc:"Tournoi — 64 joueurs",date:"Sam 15h",color:"#7C3AED",bg:"var(--violet-soft)",icon:"trophy",prize:"2000 XP"},
  ];
  return (
    <div style={{animation:"fadeUp 0.45s ease forwards"}}>
      <div style={{marginBottom:"2rem",display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:"1rem"}}>
        <div>
          <h1 style={{fontFamily:"Fraunces,serif",fontSize:"1.85rem",fontWeight:700,letterSpacing:"-0.03em"}}>Sport Intellectuel</h1>
          <p style={{color:"var(--text2)",marginTop:"0.3rem",fontSize:"0.9rem"}}>Affrontez les meilleurs cerveaux du monde.</p>
        </div>
        <div className="badge badge-teal">⚡ 247 joueurs en ligne</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem"}} className="two-col-grid">
        <div className="card">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.25rem"}}>
            <div className="section-title" style={{marginBottom:0}}>🏆 Classement Global</div>
            <div className="tab-bar">{["Semaine","Mois","Tout"].map((t,i)=><button key={t} className={`tab ${tab===i?"active":""}`} onClick={()=>setTab(i)}>{t}</button>)}</div>
          </div>
          {lb.map(p=>(
            <div key={p.rank} className="lb-row" style={{background:p.isMe?"var(--blue-soft)":"transparent",border:p.isMe?"1px solid var(--blue-mid)":"1px solid transparent",marginBottom:"0.2rem"}}>
              <div style={{fontFamily:"Fraunces,serif",fontWeight:700,width:28,textAlign:"center",fontSize:p.medal?"1.1rem":"0.85rem",color:p.rank<=3?"var(--amber)":"var(--muted)"}}>{p.medal||`#${p.rank}`}</div>
              <div style={{width:32,height:32,borderRadius:"50%",background:`hsl(${p.rank*47},45%,78%)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.72rem",fontWeight:700,color:"#fff",flexShrink:0}}>{p.name.split(" ").map(w=>w[0]).join("")}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:"0.875rem",color:p.isMe?"var(--blue)":"var(--text)",fontWeight:p.isMe?700:500}}>{p.name} {p.country} {p.isMe&&<span style={{fontSize:"0.68rem",color:"var(--muted)"}}>(moi)</span>}</div>
                <div style={{fontSize:"0.7rem",color:"var(--muted)"}}>{p.level}</div>
              </div>
              <div style={{fontFamily:"Fraunces,serif",fontWeight:700,color:"var(--text)",fontSize:"0.9rem"}}>{p.score.toLocaleString()}</div>
            </div>
          ))}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
          <div className="section-title">Compétitions à venir</div>
          {upcoming.map(c=>(
            <div key={c.name} className="card" style={{padding:"1.25rem"}}>
              <div style={{display:"flex",gap:"0.875rem"}}>
                <div style={{width:42,height:42,borderRadius:12,background:c.bg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={c.icon} size={18} color={c.color}/></div>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"Fraunces,serif",fontWeight:600,fontSize:"0.95rem",letterSpacing:"-0.02em"}}>{c.name}</div>
                  <div style={{fontSize:"0.78rem",color:"var(--text2)",margin:"0.2rem 0"}}>{c.desc}</div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span style={{fontSize:"0.7rem",color:"var(--muted)"}}>📅 {c.date}</span>
                    <div className="badge badge-amber" style={{fontSize:"0.68rem"}}>🏆 {c.prize}</div>
                  </div>
                </div>
              </div>
              <button className="btn-primary" style={{width:"100%",marginTop:"0.875rem",padding:"0.6rem",fontSize:"0.8rem"}}>S'inscrire →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ProfilePage = () => {
  const badges=[
    {icon:"🧠",name:"Mémoire de Fer",desc:"100 listes",earned:true},
    {icon:"⚡",name:"Éclair",desc:"100 calculs/60s",earned:true},
    {icon:"🎯",name:"Sniper",desc:"10 sessions parfaites",earned:true},
    {icon:"🔥",name:"Streak 30j",desc:"30 jours consécutifs",earned:false},
    {icon:"👑",name:"Top 100",desc:"Top 100 mondial",earned:false},
    {icon:"🏆",name:"Champion",desc:"Gagner un tournoi",earned:false},
  ];
  const history=[
    {date:"Aujourd'hui",module:"Logique",score:280,dur:"12min"},
    {date:"Hier",module:"Mémoire",score:350,dur:"18min"},
    {date:"15 mars",module:"Concentration",score:310,dur:"25min"},
    {date:"14 mars",module:"Lecture Rapide",score:190,dur:"8min"},
  ];
  const skills=[
    {name:"Mémoire",val:84,color:"#2563EB"},
    {name:"Lecture",val:62,color:"#7C3AED"},
    {name:"Concentration",val:91,color:"#0D9488"},
    {name:"Logique",val:76,color:"#D97706"},
    {name:"Créativité",val:48,color:"#E11D48"},
  ];
  return (
    <div style={{animation:"fadeUp 0.45s ease forwards"}}>
      <div className="card" style={{marginBottom:"1.5rem",display:"flex",alignItems:"center",gap:"2rem",padding:"2rem",flexWrap:"wrap"}}>
        <div style={{position:"relative"}}>
          <div style={{width:82,height:82,borderRadius:"50%",background:"linear-gradient(135deg,#2563EB,#7C3AED)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Fraunces,serif",fontSize:"1.8rem",fontWeight:700,color:"#fff"}}>KL</div>
          <div style={{position:"absolute",bottom:0,right:0,width:22,height:22,background:"var(--amber)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.65rem",border:"2px solid var(--bg2)"}}>⚡</div>
        </div>
        <div style={{flex:1}}>
          <h2 style={{fontFamily:"Fraunces,serif",fontSize:"1.5rem",fontWeight:700,letterSpacing:"-0.03em",marginBottom:"0.5rem"}}>Kader L.</h2>
          <div style={{display:"flex",gap:"0.625rem",flexWrap:"wrap",marginBottom:"0.5rem"}}>
            <div className="badge badge-amber">Niveau Avancé</div>
            <div className="badge badge-teal">🔥 18 jours streak</div>
          </div>
          <p style={{color:"var(--muted)",fontSize:"0.82rem"}}>Membre depuis Janvier 2026 · Objectif : Top 50 mondial</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.875rem",textAlign:"center"}}>
          {[{v:"742",l:"Score"},{v:"2 340",l:"XP Total"},{v:"#127",l:"Rang"},{v:"47",l:"Sessions"}].map(s=>(
            <div key={s.l} style={{padding:"0.75rem 1rem",background:"var(--surface)",borderRadius:12}}>
              <div style={{fontFamily:"Fraunces,serif",fontWeight:700,fontSize:"1.3rem",letterSpacing:"-0.03em"}}>{s.v}</div>
              <div style={{fontSize:"0.7rem",color:"var(--muted)",fontWeight:500}}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem"}} className="two-col-grid">
        <div className="card">
          <div className="section-title">Badges & Récompenses</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"0.75rem"}}>
            {badges.map(b=>(
              <div key={b.name} style={{textAlign:"center",padding:"1rem 0.5rem",borderRadius:12,background:b.earned?"var(--blue-soft)":"var(--surface)",border:`1px solid ${b.earned?"var(--blue-mid)":"var(--border)"}`,opacity:b.earned?1:0.5}}>
                <div style={{fontSize:"1.6rem",marginBottom:"0.35rem",filter:b.earned?"none":"grayscale(1)"}}>{b.icon}</div>
                <div style={{fontSize:"0.7rem",fontWeight:700,color:b.earned?"var(--text)":"var(--muted)",marginBottom:"0.2rem"}}>{b.name}</div>
                <div style={{fontSize:"0.62rem",color:"var(--muted)",lineHeight:1.4}}>{b.desc}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="section-title">Historique des Sessions</div>
          <div style={{display:"flex",flexDirection:"column",gap:"0.5rem"}}>
            {history.map((h,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:"1rem",padding:"0.75rem",borderRadius:10,background:"var(--surface)"}}>
                <div style={{flex:1}}>
                  <div style={{fontSize:"0.85rem",fontWeight:500}}>{h.module}</div>
                  <div style={{fontSize:"0.72rem",color:"var(--muted)",marginTop:"0.1rem"}}>{h.date} · {h.dur}</div>
                </div>
                <div style={{fontFamily:"Fraunces,serif",fontWeight:700,color:"var(--amber)",fontSize:"0.9rem"}}>+{h.score} XP</div>
              </div>
            ))}
          </div>
          <button className="btn-ghost" style={{width:"100%",marginTop:"1rem",fontSize:"0.8rem",padding:"0.6rem"}}>Voir tout l'historique</button>
        </div>
        <div className="card" style={{gridColumn:"1 / -1"}}>
          <div className="section-title">Analyse Cognitive</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:"1rem"}} className="five-col-grid">
            {skills.map(s=>(
              <div key={s.name} style={{textAlign:"center"}}>
                <div style={{position:"relative",display:"inline-flex",alignItems:"center",justifyContent:"center",marginBottom:"0.75rem"}}>
                  <svg width={76} height={76} style={{transform:"rotate(-90deg)"}}>
                    <circle cx={38} cy={38} r={30} fill="none" stroke="var(--surface)" strokeWidth={6}/>
                    <circle cx={38} cy={38} r={30} fill="none" stroke={s.color} strokeWidth={6} strokeDasharray={`${(s.val/100)*2*Math.PI*30} ${2*Math.PI*30}`} strokeLinecap="round"/>
                  </svg>
                  <span style={{position:"absolute",fontFamily:"Fraunces,serif",fontWeight:700,fontSize:"0.95rem",color:"var(--text)"}}>{s.val}</span>
                </div>
                <div style={{fontSize:"0.75rem",color:"var(--text2)",fontWeight:500}}>{s.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const MobileNav = ({ sub, setSub }) => {
  const items = [
    {id:"dashboard",icon:"home",label:"Accueil"},
    {id:"modules",icon:"brain",label:"Modules"},
    {id:"exercise",icon:"zap",label:"Exercice"},
    {id:"competition",icon:"trophy",label:"Compét."},
    {id:"profile",icon:"user",label:"Profil"},
  ];
  return (
    <div className="mobile-nav">
      <div className="mobile-nav-inner">
        {items.map(it=>(
          <button key={it.id} className={`mobile-nav-btn ${sub===it.id?"active":""}`} onClick={()=>setSub(it.id)}>
            <Icon name={it.icon} size={20}/>
            <span>{it.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const AppShell = () => {
  const [sub,setSub]=useState("dashboard");
  const [activeModule,setActiveModule]=useState(null);
  const content=()=>{
    switch(sub){
      case "dashboard":   return <Dashboard setSub={setSub}/>;
      case "modules":     return <ModulesPage setSub={setSub} setActiveModule={setActiveModule}/>;
      case "exercise":    return <ExercisePage module={activeModule}/>;
      case "competition": return <CompetitionPage/>;
      case "profile":     return <ProfilePage/>;
      default:            return <Dashboard setSub={setSub}/>;
    }
  };
  return (
    <>
      <Sidebar sub={sub} setSub={setSub}/>
      <main className="main">{content()}</main>
      <MobileNav sub={sub} setSub={setSub}/>
    </>
  );
};

export default function App() {
  const [page,setPage]=useState("landing");
  return <><G/><Navbar setPage={setPage} isApp={page!=="landing"}/>{page==="landing"?<Landing setPage={setPage}/>:<AppShell/>}</>;
}