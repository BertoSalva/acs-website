import React, {useEffect, useState} from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, Menu, X, ChevronDown, Check, Building2, Droplets, SunMedium,
  Cpu, Wrench, Gauge, ShieldCheck, FileText, Layers3, Ruler, ClipboardCheck,
  HardHat, Activity, MapPin, Phone, Mail, Globe2, UploadCloud, CheckCircle2,
  ArrowUpRight, Sparkles, CircleGauge, Workflow, Award, Search, Lightbulb,
  Factory, GraduationCap, Hospital, Hotel, Warehouse, Home, Store, Landmark,
  Dumbbell, Database, BriefcaseBusiness, Church, ChevronRight
} from 'lucide-react';
import './styles.css';

const serviceDivisions = [
  {
    id:'mechanical', eyebrow:'01', title:'Mechanical Building Services',
    short:'HVAC, ventilation, refrigeration, hot water, gas and fire systems.',
    accent:'var(--mechanical)', icon:Wrench,
    items:['HVAC & ventilation','Refrigeration','Heat pumps & hot water','Fire & gas systems','BIM & coordination','Existing-system upgrades'],
    detail:'Practical, compliant building systems engineered around comfort, safety, efficiency and constructability.',
    image:'/assets/mechanical-plant.png'
  },
  {
    id:'smart', eyebrow:'02', title:'Smart Buildings & Digital Engineering',
    short:'Metering, IoT sensors, analytics, dashboards, automation and remote fault detection.',
    accent:'var(--smart)', icon:Cpu,
    items:['Smart metering','IoT sensors','Online monitoring','AI & analytics','Predictive maintenance','Client dashboards'],
    detail:'Connected systems turn building data into clearer decisions, faster response and better control of performance.',
    image:'/assets/smart-building.png'
  },
  {
    id:'energy', eyebrow:'03', title:'Energy & Sustainability Engineering',
    short:'Solar PV, battery storage, HVAC optimisation, heat recovery and EV charging.',
    accent:'var(--energy)', icon:SunMedium,
    items:['Solar PV systems','Battery energy storage','HVAC optimisation','Heat recovery','Smart lighting & controls','EV charging infrastructure'],
    detail:'Engineering solutions that reduce energy cost, carbon exposure and dependence on unreliable supply.',
    image:'/assets/hero-building.png'
  },
  {
    id:'water', eyebrow:'04', title:'Water & Wet Services Engineering',
    short:'Water reuse, storage, treatment, pressure management, leak detection and irrigation.',
    accent:'var(--water)', icon:Droplets,
    items:['Water reuse & treatment','Smart leak detection','Water storage','Pressure management','Water quality monitoring','Smart irrigation'],
    detail:'Resilient water systems designed around demand, quality, storage, control and responsible reuse.',
    image:'/assets/hero-building.png'
  }
]

const process = [
  ['Discover','Site assessment, client brief, utility data and risk review.', Search],
  ['Define','Feasibility, options analysis, budgets and performance targets.', Lightbulb],
  ['Design','Calculations, system selection, layouts, schematics and coordination.', Ruler],
  ['Procure','Specifications, bills of quantities, tender documentation and evaluation.', FileText],
  ['Deliver','Construction monitoring, inspections, testing and commissioning.', HardHat],
  ['Improve','Performance verification, dashboards, optimisation and maintenance insights.', Activity]
]

const deliverables = [
  ['Advisory & feasibility',['Site assessments','Utility and load analysis','Options studies','Budget estimates','Risk and resilience reviews'], ClipboardCheck],
  ['Design & documentation',['Engineering calculations','Concept and detailed layouts','Schematics and schedules','Technical specifications','Bills of quantities'], Layers3],
  ['Procurement & delivery',['Tender documentation','Bid evaluation support','Site inspections','Progress and quality reporting','Testing and commissioning'], BriefcaseBusiness],
  ['Performance & optimisation',['Metering strategies','Baseline development','Performance dashboards','Fault and trend analysis','Improvement recommendations'], CircleGauge]
]

const sectors = [
  ['Commercial offices',Building2], ['Retail & mixed-use',Store], ['Residential developments',Home], ['Student accommodation',GraduationCap],
  ['Education campuses',GraduationCap], ['Healthcare facilities',Hospital], ['Industrial & warehouse',Warehouse], ['Hotels & hospitality',Hotel],
  ['Government facilities',Landmark], ['Data-intensive facilities',Database], ['Sports & recreation',Dumbbell], ['Churches & community',Church]
]

function useReveal(){
  useEffect(()=>{
    const items=[...document.querySelectorAll('[data-reveal]')];
    const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('revealed')}),{threshold:.12});
    items.forEach(i=>obs.observe(i));
    return()=>obs.disconnect();
  },[])
}

function useHashReload(){
  useEffect(()=>{
    const handleHashChange=()=>window.location.reload();
    window.addEventListener('hashchange',handleHashChange);
    return()=>window.removeEventListener('hashchange',handleHashChange);
  },[])
}

function Logo(){return <a className="brand" href="#top" aria-label="ACS Consulting Engineers home"><span className="brand-mark"><img src="/assets/acs-mark.png" alt="ACS mark"/></span><span><strong>ACS</strong><em>Consulting Engineers</em></span></a>}

function Nav(){
  const [open,setOpen]=useState(false); const [mega,setMega]=useState(false);
  return <header className="site-header"><div className="nav-shell"><Logo/>
    <nav className={open?'nav-links open':'nav-links'}>
      <a href="#about" onClick={()=>setOpen(false)}>About</a>
      <div className="mega-wrap"><button className="nav-button" onClick={()=>setMega(v=>!v)}>Services <ChevronDown size={15}/></button>
        <div className={mega?'mega open':'mega'}>
          <div className="mega-header">
            <div>
              <span className="mega-kicker">Services</span>
              <h3>Engineering disciplines</h3>
            </div>
          </div>
          <div className="mega-grid">{serviceDivisions.map(s=><a key={s.id} href={'#service/'+s.id} onClick={()=>{setOpen(false);setMega(false)}} className="mega-card"><b>{s.title}</b><ChevronRight size={16}/></a>)}</div>
        </div>
      </div>
      <a href="#industries" onClick={()=>setOpen(false)}>Industries</a><a href="#projects" onClick={()=>setOpen(false)}>Projects</a><a href="#insights" onClick={()=>setOpen(false)}>Insights</a>
    </nav>
    <a className="nav-cta" href="#contact">Discuss your project <ArrowUpRight size={16}/></a>
    <button className="mobile-toggle" onClick={()=>setOpen(v=>!v)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
  </div></header>
}

function Hero(){return <section className="hero" id="top"><div className="hero-media"/><div className="hero-grid"/>
  <div className="container hero-content" data-reveal>
    <div className="eyebrow"><span></span> Mechanical · Smart Buildings · Energy · Water</div>
    <h1>Integrated engineering for <em>smarter, more resilient</em> buildings.</h1>
    <p>From feasibility and concept design through tender documentation, construction monitoring and commissioning — ACS coordinates the systems that make buildings perform.</p>
    <div className="hero-actions"><a className="btn primary" href="#services">Explore our services <ArrowRight size={18}/></a><a className="btn ghost" href="#contact">Discuss your project</a></div>
    <div className="hero-proof"><div><strong>4</strong><span>connected engineering disciplines</span></div><div><strong>6</strong><span>stages from discovery to improvement</span></div><div><strong>1</strong><span>coordinated engineering team</span></div></div>
  </div>
  <div className="scroll-cue">Scroll to explore <span></span></div>
</section>}

function Direction(){return <section className="section" id="about"><div className="container split" data-reveal>
  <div><div className="section-kicker">Our direction</div><h2>From single systems to whole-building performance.</h2><p className="lead">ACS is building on proven HVAC and mechanical expertise to deliver integrated engineering solutions that connect comfort, energy, water, controls and operational data.</p><a className="text-link" href="#process">See how we support a project <ArrowRight size={17}/></a></div>
  <div className="direction-panel"><div className="direction-card"><span>Current foundation</span><b>Mechanical expertise</b><ul><li>HVAC engineering</li><li>Mechanical ventilation</li><li>Heat pumps & hot water</li><li>Fire & wet services</li></ul></div><div className="direction-card accent"><span>Expanded capability</span><b>Integrated performance</b><ul><li>Smart buildings</li><li>Energy systems</li><li>Water resilience</li><li>Digital monitoring</li></ul></div></div>
</div></section>}

function Services(){const [active,setActive]=useState(0); const s=serviceDivisions[active]; return <section className="section services-section" id="services"><div className="container" data-reveal>
  <div className="section-head"><div><div className="section-kicker">Integrated service portfolio</div><h2>Four disciplines. One coordinated approach.</h2></div><p>Designed around the client’s building and infrastructure needs — from feasibility through commissioning and performance review.</p></div>
  <div className="service-tabs">{serviceDivisions.map((item,i)=><button key={item.id} onClick={()=>setActive(i)} className={i===active?'active':''} style={{'--tab-accent':item.accent}}><item.icon size={18}/>{item.title}</button>)}</div>
  <div className="service-feature" style={{'--service-accent':s.accent}}>
    <div className="service-copy"><span className="service-number">{s.eyebrow}</span><h3>{s.title}</h3><p>{s.detail}</p><div className="service-list">{s.items.map((x,i)=><div key={x}><span>{String(i+1).padStart(2,'0')}</span>{x}</div>)}</div><a className="text-link" href="#contact">Discuss this service <ArrowRight size={17}/></a></div>
    <div className="service-image"><img src={s.image} alt="ACS engineering visual"/><div className="image-label"><span style={{background:s.accent}}></span>{s.short}</div></div>
  </div>
</div></section>}

function Process(){return <section className="section dark-section" id="process"><div className="container" data-reveal><div className="section-head inverse"><div><div className="section-kicker">How we support your project</div><h2>A clear path from business need to measurable engineering solution.</h2></div><p>Engage ACS for a standalone discipline, multidisciplinary package, specialist advisory, audit or performance-improvement programme.</p></div>
  <div className="process-grid">{process.map(([title,desc,Icon],i)=><article key={title}><div className="process-icon"><Icon size={19}/></div><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p>{i<5&&<div className="connector"/>}</article>)}</div>
</div></section>}

function Deliverables(){return <section className="section"><div className="container" data-reveal><div className="section-head"><div><div className="section-kicker">What clients receive</div><h2>Professional outputs that move projects forward.</h2></div><p>Engineering deliverables structured to support approvals, procurement, construction and long-term operation.</p></div>
  <div className="deliverables-grid">{deliverables.map(([title,items,Icon])=><article key={title}><div className="deliverable-icon"><Icon size={21}/></div><h3>{title}</h3><ul>{items.map(x=><li key={x}><Check size={14}/>{x}</li>)}</ul></article>)}</div>
</div></section>}

function Value(){return <section className="section value-section"><div className="container value-grid" data-reveal><div className="value-visual"><div className="orb o1"></div><div className="orb o2"></div><div className="value-center"><Workflow size={34}/><strong>Integrated<br/>engineering</strong></div></div><div><div className="section-kicker">The value of integration</div><h2>Better decisions happen when building systems are designed together.</h2><div className="value-points"><div><Gauge/><span><b>Shared data foundation</b><small>Meters and sensors create one reliable view of building performance.</small></span></div><div><Sparkles/><span><b>Coordinated controls</b><small>HVAC, lighting, pumps, storage and generation respond intelligently.</small></span></div><div><ShieldCheck/><span><b>Earlier risk detection</b><small>Leaks, faults and abnormal consumption are identified before they escalate.</small></span></div><div><CircleGauge/><span><b>Measurable outcomes</b><small>Dashboards and verification show whether the solution is delivering value.</small></span></div></div></div></div></section>}

function Industries(){return <section className="section industries" id="industries"><div className="container" data-reveal><div className="section-head"><div><div className="section-kicker">Where our services apply</div><h2>Engineering shaped around the building, not a template.</h2></div><p>Solutions can be tailored to new developments, refurbishments, campuses and operating facilities.</p></div><div className="sector-grid">{sectors.map(([name,Icon])=><div key={name}><Icon size={20}/><span>{name}</span></div>)}</div></div></section>}

function Outcomes(){const arr=[['Comfort & safety','Healthy indoor environments, compliant systems and dependable operation.'],['Resource efficiency','Lower energy and water waste through appropriate technology and controls.'],['Resilience','Backup, storage, redundancy and early-warning systems that protect operations.'],['Visibility & control','Live data, dashboards and alerts that help teams respond faster.'],['Maintainability','Clear documentation, sensible access and systems facilities teams can manage.'],['Long-term value','Solutions evaluated across capital cost, operating cost, risk and future expansion.']];return <section className="section outcomes"><div className="container" data-reveal><div className="section-kicker">Outcomes we design for</div><h2>Every recommendation should connect to a clear operational or business objective.</h2><div className="outcome-grid">{arr.map(([a,b],i)=><article key={a}><span>0{i+1}</span><h3>{a}</h3><p>{b}</p></article>)}</div></div></section>}

function Projects(){return <section className="section projects" id="projects"><div className="container" data-reveal><div className="section-head"><div><div className="section-kicker">Projects & evidence</div><h2>Capability should be demonstrated, not overstated.</h2></div><p>The strategy recommends structured case studies with scope, challenge, engineering solution and measurable outcomes.</p></div><div className="project-placeholder"><div className="placeholder-media"><img src="/assets/mechanical-plant.png" alt="Mechanical plantroom"/></div><div><span className="tag">Case study framework</span><h3>Project portfolio ready for verified ACS work.</h3><p>This concept intentionally avoids inventing project names or client outcomes. Add only authorised projects, technical data and approved imagery.</p><div className="case-grid"><span><b>01</b> Project summary</span><span><b>02</b> Engineering challenge</span><span><b>03</b> ACS solution</span><span><b>04</b> Scope of work</span><span><b>05</b> Outcomes</span><span><b>06</b> Approved gallery</span></div></div></div></div></section>}

function Insights(){return <section className="section insights" id="insights"><div className="container" data-reveal><div className="section-head"><div><div className="section-kicker">Engineering insights</div><h2>Useful answers to the questions clients actually ask.</h2></div><p>Original, engineer-reviewed content can build trust while improving search visibility and technical discoverability.</p></div><div className="insight-grid">{['How much backup water storage does a commercial building need?','What is included in an HVAC consulting engineer’s scope?','What is the difference between a BMS and an energy-monitoring system?'].map((x,i)=><article key={x}><span>Guide · 0{i+1}</span><h3>{x}</h3><a href="#contact">Discuss with ACS <ArrowUpRight size={16}/></a></article>)}</div></div></section>}

function Contact(){const [status,setStatus]=useState('idle'); const submit=e=>{e.preventDefault();setStatus('loading');setTimeout(()=>setStatus('done'),900)};return <section className="section contact" id="contact"><div className="container contact-grid" data-reveal><div className="contact-copy"><div className="section-kicker light">Start a project conversation</div><h2>Let’s define the right engineering solution for your project.</h2><p>Engage ACS for a project briefing, site assessment, feasibility study or multidisciplinary engineering proposal.</p><div className="contact-list"><a href="tel:0114350403"><Phone size={17}/>011 435 0403</a><a href="mailto:ricky@acsjhb.co.za"><Mail size={17}/>ricky@acsjhb.co.za</a><a href="https://www.acsjhb.co.za" target="_blank" rel="noreferrer"><Globe2 size={17}/>www.acsjhb.co.za</a><span><MapPin size={17}/>27 Fransch Hoek Drive, Oakdene Ext 1, Johannesburg, 2197</span></div></div>
<form className="enquiry-form" onSubmit={submit}><div className="form-row"><label>Name<input required placeholder="Your name"/></label><label>Company<input required placeholder="Company name"/></label></div><div className="form-row"><label>Email<input required type="email" placeholder="name@company.co.za"/></label><label>Phone<input placeholder="Contact number"/></label></div><div className="form-row"><label>Required service<select required defaultValue=""><option value="" disabled>Select service</option>{serviceDivisions.map(s=><option key={s.id}>{s.title}</option>)}</select></label><label>Project stage<select defaultValue=""><option value="">Select stage</option><option>Feasibility</option><option>Concept design</option><option>Detailed design</option><option>Tender / procurement</option><option>Construction</option><option>Existing facility / upgrade</option></select></label></div><label>Project brief<textarea required rows="4" placeholder="Tell us about the building, location, scope and what you need help with."/></label><label className="upload"><UploadCloud size={20}/><span><b>Attach drawing or project brief</b><small>Optional — PDF, DWG reference, image or document</small></span><input type="file"/></label><button className={'submit '+status} disabled={status==='loading'||status==='done'}>{status==='idle'&&<>Submit project enquiry <ArrowRight size={18}/></>}{status==='loading'&&<><span className="spinner"/>Sending enquiry…</>}{status==='done'&&<><CheckCircle2 size={19}/> Enquiry captured</>}</button>{status==='done'&&<p className="success-note">Demo interaction complete. Connect this form to your preferred email, CRM or serverless endpoint for production.</p>}</form>
</div></section>}

function ServicePage({ service }){
 return <main>
   <section className="service-page hero service-page-section" id={service.id}>
     <div className="service-page-backdrop" style={{backgroundImage:`linear-gradient(90deg, rgba(5,18,32,.9), rgba(5,18,32,.75)), url(${service.image})`}} />
     <div className="container service-page-header" data-reveal>
       <div className="section-kicker light">{service.eyebrow}</div>
       <h1>{service.title}</h1>
       <p>{service.detail}</p>
       <div className="service-page-actions">
         <a className="btn primary" href="#contact">Discuss this service <ArrowRight size={18}/></a>
         <a className="btn ghost" href="#services">Back to services</a>
       </div>
     </div>
   </section>
   <section className="section service-page-content">
     <div className="container service-shell" data-reveal>
       <div className="service-detail-panel">
         <div className="panel-intro">
           <span className="mini-label">Capability</span>
           <h2>What this service delivers</h2>
         </div>
         <div className="service-list service-list-page">{service.items.map((x,i)=><div key={x}><span>{String(i+1).padStart(2,'0')}</span>{x}</div>)}</div>
       </div>
       <aside className="service-side-card">
         <span className="mini-label">Overview</span>
         <h3>{service.short}</h3>
         <ul>
           <li>Feasibility and concept definition</li>
           <li>Design coordination and documentation</li>
           <li>Procurement and delivery support</li>
           <li>Performance review and optimisation</li>
         </ul>
         <a href="#contact" className="text-link">Start a conversation <ArrowRight size={17}/></a>
       </aside>
     </div>
   </section>
 </main>
}
 
function Footer(){return <footer><div className="container footer-grid"><div><Logo/><p>Mechanical, energy, water and smart infrastructure engineering.</p></div><div><b>Explore</b><a href="#about">About</a><a href="#services">Services</a><a href="#industries">Industries</a><a href="#projects">Projects</a></div><div><b>Contact</b><a href="tel:0114350403">011 435 0403</a><a href="mailto:ricky@acsjhb.co.za">ricky@acsjhb.co.za</a><span>Johannesburg, South Africa</span></div></div><div className="container footer-bottom"><span>© 2026 ACS Consulting Engineers.</span><span>Website concept based on ACS engineering capability & transformation strategy.</span></div></footer>}
 
function App(){
  useReveal();
  useHashReload();
  const [route, setRoute] = useState(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash : '';
    const match = hash.match(/^#?service\/(.+)$/i);
    return match ? match[1] : '';
  });

  useEffect(() => {
    const updateRoute = () => {
      const hash = window.location.hash;
      const match = hash.match(/^#?service\/(.+)$/i);
      setRoute(match ? match[1] : '');
    };
    window.addEventListener('hashchange', updateRoute);
    return () => window.removeEventListener('hashchange', updateRoute);
  }, []);

  const selectedService = serviceDivisions.find(s => s.id === route);

  if (selectedService) {
    return <><Nav/><ServicePage service={selectedService}/><Footer/></>;
  }

  return <><Nav/><main><Hero/><Direction/><Services/><Process/><Deliverables/><Value/><Industries/><Outcomes/><Projects/><Insights/><Contact/></main><Footer/></>
}

createRoot(document.getElementById('root')).render(<App />)
