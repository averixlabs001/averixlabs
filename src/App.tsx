import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, AudioLines, Box, Check, ChevronRight, CircuitBoard, Cloud, Command, Database, FileText, GitBranch, Globe2, Layers3, Menu, Radio, Server, ShieldCheck, Smartphone, TrendingUp, Users, X } from 'lucide-react'
import { animate, motion, MotionConfig, useReducedMotion } from 'motion/react'
import { ProjectArtwork } from './components/ProjectArtwork'

const SystemDemo = lazy(() => import('./demos/SystemDemos').then(m => ({ default: m.SystemDemo })))

const nav = [['Capabilities', '#capabilities'], ['Systems', '#systems'], ['Case Studies', '#case-studies'], ['Delivery Engine', '#delivery'], ['Company', '#company']]
const metrics = [['7+', 'Flagship Production IPs Shipped'], ['99.99%', 'Cloud & Microservices Uptime'], ['18,450+', 'Enterprise SKUs Managed Live'], ['24/7', 'Autonomous AI & Support Coverage']]
const telemetry = [
  { label: 'Overview', heading: 'System throughput', value: '2,418', unit: 'req / min', change: '+12.4%', labels: ['Cloud uptime', 'SKUs synced', 'Voice AI', 'GST & ledger'], values: ['99.99%', '18,450+', '24/7', 'Synced'], points: '0,86 18,84 36,91 54,72 72,77 90,61 108,70 126,58 144,71 162,46 180,55 198,61 216,43 234,53 252,30 270,37 288,49 306,27 324,32 342,14 360,23 378,8 396,16 414,3 432,10 450,0' },
  { label: 'Infrastructure', heading: 'Cloud availability', value: '99.99%', unit: 'uptime', change: 'Nominal', labels: ['Regions', 'Response', 'Replicas', 'Cloud status'], values: ['03', '42 ms', '06', 'Healthy'], points: '0,64 30,63 60,65 90,42 120,43 150,40 180,43 210,26 240,27 270,28 300,13 330,15 360,13 390,13 420,7 450,8' },
  { label: 'Operations', heading: 'Inventory sync', value: '18,450+', unit: 'SKUs', change: 'Synced', labels: ['Branches', 'GST journals', 'Sync lag', 'Ledger'], values: ['08', '1,082', '2 s', 'Current'], points: '0,94 30,90 60,90 90,69 120,64 150,67 180,44 210,45 240,40 270,42 300,20 330,23 360,20 390,17 420,12 450,2' },
  { label: 'Voice AI', heading: 'Agent sessions', value: '24/7', unit: 'coverage', change: 'Active', labels: ['Agents online', 'Qualified', 'Response', 'CRM sync'], values: ['12', '96%', '310 ms', 'Active'], points: '0,90 30,68 60,78 90,45 120,54 150,74 180,48 210,19 240,38 270,30 300,6 330,32 360,24 390,15 420,34 450,11' },
]
const capabilities = [
  { title: 'Enterprise ERP & GST Billing', desc: 'Custom inventory, supplier payouts, multi-branch stock synchronization, and automated GST compliance.', icon: Database, screen: 'Inventory control', metric: '18,450+', caption: 'SKUs in sync', columns: ['Branch', 'Inventory', 'Status'], rows: [['Central warehouse', '8,240 SKUs', 'Synced'], ['North distribution', '5,120 SKUs', 'Synced'], ['East retail', '5,090 SKUs', 'Synced']] },
  { title: 'Multi-Tenant SaaS & PaaS', desc: 'Scalable cloud APIs, role-based access control, subscription billing, and isolated tenant architecture.', icon: Layers3, screen: 'Tenant administration', metric: '03', caption: 'Isolated workspaces', columns: ['Tenant', 'Plan', 'Status'], rows: [['Acme Logistics', 'Enterprise', 'Active'], ['Meridian Supply', 'Enterprise', 'Active'], ['Northstar Retail', 'Growth', 'Active']] },
  { title: '24/7 AI & Voice Calling Agents', desc: 'Autonomous inbound and outbound voice agents, lead qualification, appointment booking, and CRM sync.', icon: AudioLines, screen: 'Voice agent console', metric: '24/7', caption: 'Coverage window', columns: ['Workflow', 'Channel', 'Status'], rows: [['Lead qualification', 'Outbound', 'Active'], ['Appointment booking', 'Inbound', 'Active'], ['CRM reconciliation', 'Integration', 'Synced']] },
  { title: 'Tailored Custom CRMs', desc: 'Bespoke deal pipelines, automated follow-ups, dealer networks, and executive revenue forecasting.', icon: Users, screen: 'Deal pipeline', metric: '₹24.8L', caption: 'Open pipeline value', columns: ['Account', 'Stage', 'Status'], rows: [['Horizon Supply', 'Proposal', 'Open'], ['Sable Group', 'Discovery', 'Open'], ['Vertex Tools', 'Contract', 'Won']] },
  { title: 'Web & Native Mobile Apps', desc: 'High-speed Next.js web portals and cross-platform iOS/Android applications with real-time sync.', icon: Smartphone, screen: 'Release dashboard', metric: '03', caption: 'Platforms in sync', columns: ['Platform', 'Release', 'Status'], rows: [['Web portal', 'v2.8.1', 'Live'], ['iOS app', 'v2.8.1', 'Live'], ['Android app', 'v2.8.1', 'Live']] },
  { title: 'SEO, AEO & Growth Systems', desc: 'Technical SEO, AI Engine Optimization for ChatGPT and Perplexity citation visibility, and ROI-tracked acquisition.', icon: TrendingUp, screen: 'Acquisition intelligence', metric: '+32%', caption: 'Organic discovery', columns: ['Channel', 'Signal', 'Status'], rows: [['Organic search', 'Index coverage', 'Tracked'], ['AI citations', 'Answer mentions', 'Tracked'], ['Campaigns', 'Conversion ROI', 'Tracked']] },
]
const capabilityLabels = ['ERP & Billing', 'SaaS & PaaS', 'AI & Voice', 'Custom CRM', 'Web & Mobile', 'Search & Growth']
const capabilityFlows = [
  ['Stock sync', 'Supplier payouts', 'GST invoices'],
  ['Isolated tenants', 'Role-based access', 'Subscription billing'],
  ['Lead qualification', 'Appointment booking', 'CRM sync'],
  ['Deal pipelines', 'Follow-ups', 'Revenue forecasts'],
  ['Web portals', 'iOS & Android', 'Real-time sync'],
  ['Technical SEO', 'AI citations', 'Acquisition tracking'],
]

function CapabilityArt({ selected }: { selected: number }) {
  const layers = [0, 1, 2]
  const scenes = [
    <><path d="M106 118h80m88 0h80M230 118v71" className="cap-trace"/>{[[75,118],[230,118],[385,118],[230,190]].map(([x,y], i) => <g className="cap-part" key={x + y} style={{ animationDelay: `${i * .13}s` }}><path d={`M${x} ${y-37}l42 22v42l-42 22-42-22v-42z`} fill="url(#cap-glass)" stroke="currentColor"/><path d={`M${x-42} ${y-15}l42 22 42-22m-42 22v42`} stroke="currentColor" opacity=".55"/></g>)}</>,
    <>{layers.map(i => <g className="cap-part" key={i} style={{ animationDelay: `${i * .17}s` }}><path d={`M230 ${64+i*45}l120 47-120 47-120-47z`} fill="url(#cap-glass)" stroke="currentColor"/><path d={`M110 ${111+i*45}v16l120 47 120-47v-16M230 ${158+i*45}v16`} stroke="currentColor" opacity=".5"/></g>)}</>,
    <><circle cx="230" cy="130" r="103" stroke="currentColor" opacity=".17"/><circle cx="230" cy="130" r="75" stroke="currentColor" opacity=".3" strokeDasharray="3 7"/>{[14,23,41,31,56,83,124,75,105,63,39,57,28,18,12].map((height,i) => <rect key={i} className="cap-wave" x={86+i*20} y={130-height/2} width="8" height={height} rx="4" fill="currentColor" style={{ animationDelay:`${i*.065}s` }}/>)}</>,
    <>{layers.map(i => <g key={i} className="cap-part" style={{ animationDelay:`${i*.18}s` }}><rect x={62+i*117} y={55+i*18} width="102" height="143" rx="10" fill="url(#cap-glass)" stroke="currentColor"/><path d={`M${77+i*117} ${78+i*18}h39m-39 34h72m-72 29h72m-72 29h51`} stroke="currentColor" strokeWidth="3" opacity=".65"/><circle cx={146+i*117} cy={78+i*18} r="4" fill="currentColor"/></g>)}</>,
    <><g className="cap-part"><rect x="65" y="54" width="281" height="148" rx="13" fill="url(#cap-glass)" stroke="currentColor"/><path d="M65 80h281m-252 22h145m-145 20h88m-88 23h153m-153 21h91" stroke="currentColor" opacity=".6"/><circle cx="81" cy="68" r="3" fill="currentColor"/></g><g className="cap-part" style={{animationDelay:'.2s'}}><rect x="290" y="95" width="101" height="138" rx="14" fill="#fff" stroke="currentColor"/><rect x="304" y="119" width="73" height="62" rx="7" fill="url(#cap-glass)" stroke="currentColor" opacity=".65"/><path d="M307 197h63m-46 14h27" stroke="currentColor" opacity=".6"/></g></>,
    <><path d="M69 205h322M69 160h322M69 115h322M69 70h322" stroke="currentColor" opacity=".2"/>{[24,42,62,49,87,94,126,145].map((height,i) => <rect key={i} className="cap-wave" style={{animationDelay:`${i*.09}s`}} x={83+i*39} y={205-height} width="22" height={height} rx="3" fill="url(#cap-glass)" stroke="currentColor"/>)}
      <path className="cap-trace" d="m82 169 42-17 40 4 34-28 39 7 44-43 34 5 61-53" strokeWidth="2"/><circle cx="376" cy="44" r="5" fill="currentColor"/></>,
  ]
  return <svg className="cap-art" viewBox="0 0 460 265" fill="none" aria-hidden="true">
    <defs><linearGradient id="cap-glass" x2="0" y2="1"><stop stopColor="currentColor" stopOpacity=".36"/><stop offset="1" stopColor="currentColor" stopOpacity=".06"/></linearGradient></defs>
    <path d="M23 39V22h17m380 0h17v17m0 188v17h-17m-380 0H23v-17" stroke="currentColor" opacity=".42"/>
    {scenes[selected]}
  </svg>
}

function CapabilityPreview({ selected }: { selected: number }) {
  const service = capabilities[selected]
  const [replay, setReplay] = useState(0)

  return <article id="capability-preview" className="cap-stage" data-service={selected} aria-labelledby="cap-title">
    <div className="cap-visual">
      <div className="cap-visual-label"><span>{service.screen}</span><span className="cap-demo">ILLUSTRATIVE DEMO</span></div>
      <CapabilityArt key={`${selected}-${replay}`} selected={selected}/>
      <div className="cap-visual-footer">
        <div className="cap-metric"><strong>{service.metric}</strong><span>{service.caption}</span></div>
        <button type="button" className="cap-replay" onClick={() => setReplay(replay + 1)} aria-label="Replay illustration">↻ <span>Replay</span></button>
      </div>
    </div>
    <motion.div key={selected} className="cap-story" initial={{ opacity:.55, y:6 }} animate={{ opacity:1, y:0 }} transition={{ duration:.34 }}>
      <h3 id="cap-title">{service.title}</h3>
      <p>{service.desc}</p>
      <ul>{capabilityFlows[selected].map(item => <li key={item}>{item}</li>)}</ul>
    </motion.div>
  </article>
}
const systems = [
  { name: 'Boltman', short: 'ERP & CRM', category: 'Hardware Store Enterprise CRM & ERP', desc: 'Multi-branch stock control, 18,450+ SKUs tracked, B2B dealer pipelines, and instant quote-to-GST invoicing.', stat: '18,450+', label: 'SKUs tracked', icon: Box, preview: [['Branch inventory', 'Synced'], ['Dealer pipeline', 'Active'], ['GST invoicing', 'Ready']] },
  { name: 'Restaurant AI', short: 'Computer vision', category: 'CCTV Computer Vision & Ops Optimization', desc: 'AI-powered analysis of live CCTV footage to optimize table turnover, kitchen prep flow, queue wait times, and staff efficiency.', stat: '−41%', label: 'Operational bottlenecks', icon: CircuitBoard, preview: [['Table occupancy', 'Tracking'], ['Kitchen prep', 'Monitoring'], ['Queue analysis', 'Active']] },
  { name: 'GasFlow', short: 'Distribution ERP', category: 'Live LPG Distribution & Billing ERP', desc: 'Real-time cylinder inventory tracking, distributor ledgers, and automated GST billing.', stat: 'Live', label: 'Cylinder inventory', icon: Database, preview: [['Cylinder inventory', 'Tracking'], ['Distributor ledgers', 'Synced'], ['GST billing', 'Ready']] },
  { name: 'ResourceFlow', short: 'Workforce analytics', category: 'Enterprise Workforce & Capacity Analytics', desc: 'Real-time department utilization, sprint capacity planning, and delivery forecasting.', stat: 'Real-time', label: 'Capacity insights', icon: Users, preview: [['Department utilization', 'Tracking'], ['Sprint capacity', 'Planned'], ['Delivery forecast', 'Updated']] },
  { name: 'MyBuddy', short: 'Microservices', category: 'Microservices Automation Engine', desc: 'High-availability utility autopay and recurring service booking engine built on Redis, RabbitMQ, and Kubernetes.', stat: '99.99%', label: 'Uptime', icon: Cloud, preview: [['Utility autopay', 'Active'], ['Recurring bookings', 'Scheduled'], ['Queue workers', 'Healthy']] },
  { name: 'StudyAI', short: 'Document intelligence', category: 'Gemini AI Document Intelligence Pipeline', desc: 'Automated OCR and LLM pipeline converting dense PDFs into structured summaries, flashcards, mind maps, and assessments.', stat: '4', label: 'Structured output types', icon: FileText, preview: [['OCR extraction', 'Complete'], ['Gemini analysis', 'Complete'], ['Study materials', 'Ready']] },
  { name: 'Rent Easy', short: 'Marketplace', category: 'Verified Accommodation Marketplace', desc: 'Smart filtering, 100% verified listings, and direct owner-tenant communication.', stat: '100%', label: 'Verified listings', icon: Globe2, preview: [['Listing verification', 'Active'], ['Smart filters', 'Ready'], ['Owner messaging', 'Available']] },
]
const stages = [
  { name: 'Frame', desc: 'Map users, edge cases, business rules, and ROI targets.', outputs: ['User & workflow map', 'Business rules', 'Success criteria'], icon: Command },
  { name: 'Shape', desc: 'System architecture, database schema, and interactive UI prototypes.', outputs: ['Architecture blueprint', 'Data model', 'Interactive prototypes'], icon: Layers3 },
  { name: 'Build', desc: 'Production full-stack engineering: Next.js, APIs, microservices, and AI agents.', outputs: ['Production application', 'Documented APIs', 'Integration workflows'], icon: GitBranch },
  { name: 'Validate', desc: 'Automated testing, security hardening, and real-world load verification.', outputs: ['Automated tests', 'Security review', 'Load test results'], icon: ShieldCheck },
  { name: 'Handoff', desc: 'Zero-downtime cloud deployment, documentation, and 24/7 ongoing SLA support.', outputs: ['Cloud deployment', 'Runbooks & documentation', 'Support plan'], icon: Cloud },
]
const pad = (number: number) => String(number).padStart(2, '0')

function Brand() {
  return <a className="brand" href="#top" aria-label="Averix Labs home"><svg className="brand-mark" width="23" height="17" viewBox="2 1.5 36 26.5" fill="none" aria-hidden="true"><path d="M2 28 16.2 3.2Q17.2 1.5 19.2 1.5h1.6q2 0 3 1.7l5 8.7-6.3 3.7-2.5-4.4-8.2 14.3Q10.4 28 7.8 28H2Z" fill="currentColor"/><path d="M24.35 18.8 30.62 15.1 38 28h-5.8q-2.6 0-4-2.5l-3.85-6.7Z" fill="#0057ff"/></svg><span>VERIX<span className="brand-labs"> LABS</span></span></a>
}

function AnimatedNumber({ value }: { value: string }) {
  const reducedMotion = useReducedMotion()
  const match = !value.includes('/') ? value.match(/^([+-]?)([\d,]+(?:\.\d+)?)(.*)$/) : null
  const [display, setDisplay] = useState(value)
  const currentRef = useRef(0)

  useEffect(() => {
    if (!match || reducedMotion) {
      setDisplay(value)
      return
    }
    const [, prefix, rawNum, suffix] = match
    const target = Number(rawNum.replace(/,/g, ''))
    const decimals = rawNum.includes('.') ? rawNum.split('.')[1].length : 0
    const hasCommas = rawNum.includes(',')
    const minDigits = decimals === 0 && !hasCommas && rawNum.startsWith('0') ? rawNum.length : 0
    const format = (n: number) => {
      const fixed = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString()
      const formatted = hasCommas
        ? Number(fixed).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
        : minDigits > 0
          ? fixed.padStart(minDigits, '0')
          : fixed
      return `${prefix}${formatted}${suffix}`
    }
    const controls = animate(currentRef.current, target, {
      duration: currentRef.current === 0 ? 0.75 : 0.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: latest => {
        currentRef.current = latest
        setDisplay(format(latest))
      },
    })
    return () => controls.stop()
  }, [value, reducedMotion])

  return <>{display}</>
}

function CommandCanvas() {
  const [selected, setSelected] = useState(0)
  const [tick, setTick] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setInterval(() => setTick(t => t + 1), 2400)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  const data = telemetry[selected]
  const icons = [Cloud, Box, AudioLines, Database]
  const liveDelta = reducedMotion ? 0 : [0, 6, -3, 4, -2, 8][tick % 6]
  const liveValue = selected === 0
    ? (2418 + liveDelta).toLocaleString('en-US')
    : selected === 2
      ? `${(18450 + Math.max(0, liveDelta)).toLocaleString('en-US')}+`
      : data.value

  const coords = data.points.split(' ')
  const [rawX, rawY] = coords[coords.length - 1].split(',').map(Number)
  const liveY = Math.max(0, Math.min(100, rawY - Math.round(liveDelta * 0.4)))
  const livePoints = [...coords.slice(0, -1), `${rawX},${liveY}`].join(' ')

  return <div className="canvas-wrap">
    <span className="canvas-cross canvas-cross-top" aria-hidden="true">+</span><span className="canvas-cross canvas-cross-bottom" aria-hidden="true">+</span>
    <div className="command-canvas">
      <div className="canvas-header"><span className="flex min-w-0 items-center gap-2.5"><span className="terminal-icon"><Activity size={15}/></span><span>Enterprise Command</span></span><span className="system-status"><i/> SIMULATION</span></div>
      <div className="canvas-tabs" aria-label="Telemetry views">{telemetry.map((tab, i) => <button key={tab.label} type="button" onClick={() => setSelected(i)} aria-pressed={selected === i}>{tab.label}</button>)}</div>
      <motion.div className="canvas-main" key={selected} initial={{ opacity: .65, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .28 }}>
        <div className="graph">
          <div className="flex items-start justify-between gap-2"><div><p className="graph-label">{data.heading}</p><div className="graph-value"><AnimatedNumber value={liveValue}/> <small>{data.unit}</small></div></div><span className="graph-chip"><TrendingUp size={12}/><AnimatedNumber value={data.change}/></span></div>
          <div className="chart-body" aria-hidden="true"><div className="chart-scale"><span>{selected === 0 ? '3.0k' : '100'}</span><span>{selected === 0 ? '2.0k' : '75'}</span><span>{selected === 0 ? '1.0k' : '50'}</span><span>0</span></div><div className="chart-plot"><svg viewBox="0 -5 450 110" preserveAspectRatio="none"><defs><linearGradient id="trace-fill" x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#3374ff" stopOpacity=".48"/><stop offset="1" stopColor="#3374ff" stopOpacity="0"/></linearGradient></defs><motion.polygon points={`0,105 ${livePoints} 450,105`} fill="url(#trace-fill)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .7, delay: .15 }}/><motion.polyline points={livePoints} fill="none" stroke="#5488ff" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" initial={{ pathLength: 0, opacity: .45 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: .85, ease: [0.16, 1, 0.3, 1] }}/></svg><motion.span className="chart-live-dot" style={{ left: `${(rawX / 450) * 100}%`, top: `${((liveY + 5) / 110) * 100}%` }} initial={{ opacity: 0, scale: .4 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .3, delay: .7 }}/></div></div>
          <div className="chart-times" aria-hidden="true"><span>08:00</span><span>10:00</span><span>12:00</span><span>14:00</span><span>16:00</span></div>
        </div>
        <div className="canvas-metrics">{data.labels.map((label, i) => { const Icon = icons[i]; return <div className="canvas-metric" key={label}><Icon size={14}/><strong><AnimatedNumber value={data.values[i]}/></strong><span>{label}</span></div> })}</div>
      </motion.div>
      <div className="canvas-footer"><span><i/> All systems operational</span><span><Globe2 size={13}/> AP-SOUTH-1</span></div>
    </div>
    <div className="canvas-caption"><span><span className="caption-square"/> FIG. 01 <b>/</b> ENTERPRISE COMMAND CANVAS</span><span>ILLUSTRATIVE DATA</span></div>
  </div>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [cap, setCap] = useState(0)
  const [stage, setStage] = useState(0)
  const [project, setProject] = useState(0)
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formMessage, setFormMessage] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const currentStage = stages[stage]
  const currentProject = systems[project]
  async function submitBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (data.get('botcheck')) return

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined
    if (!accessKey) {
      setFormStatus('error')
      setFormMessage('Form endpoint is not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY to your .env file.')
      return
    }

    setFormStatus('submitting')
    setFormMessage('')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Engineering Brief — ${data.get('company')}`,
          from_name: 'Averix Labs Website',
          name: data.get('name'),
          company: data.get('company'),
          contact: data.get('contact'),
          system_type: data.get('type'),
          timeline: data.get('timeline'),
        }),
      })
      const result = await response.json()
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Submission failed')
      }
      form.reset()
      setFormStatus('success')
      setFormMessage("Brief sent! We'll review your requirements and reach out shortly.")
    } catch {
      setFormStatus('error')
      setFormMessage('Could not send your brief right now. Please try again or call +91 98325 60193.')
    }
  }

  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#main">Skip to content</a>
    <div id="top"/>
    <header className="site-header">
      <div className="shell header-inner"><Brand/><nav className="desktop-nav" aria-label="Primary">{nav.map(([label, url]) => <a href={url} key={url}>{label}</a>)}</nav><div className="header-actions"><a className="ghost-link" href="#contact">Book Architecture Call</a><a className="button button-dark" href="#contact">Start a Project <ArrowUpRight size={15}/></a></div><button className="menu-trigger" type="button" aria-controls="mobile-nav" aria-expanded={menu} aria-label={menu ? 'Close navigation' : 'Open navigation'} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button></div>
      {menu && <nav className="mobile-nav shell" id="mobile-nav" aria-label="Mobile navigation" onKeyDown={event => { if (event.key === 'Escape') { setMenu(false); document.querySelector<HTMLButtonElement>('.menu-trigger')?.focus() } }}>{[...nav, ['Start a Project', '#contact']].map(([label, url]) => <a href={url} onClick={() => setMenu(false)} key={url}>{label}<ArrowUpRight size={16}/></a>)}</nav>}
    </header>
    <main id="main">
      <section className="hero">
        <div className="shell hero-shell">
          <div className="hero-copy">
            <p className="hero-eyebrow"><span/>ENTERPRISE SOFTWARE &amp; APPLIED AI</p>
            <h1>We engineer the core systems modern enterprises <em>run on.</em></h1>
            <p className="hero-description">Replace disconnected spreadsheets, siloed tools, and manual workflows with custom ERPs, multi-tenant SaaS platforms, and 24/7 AI automation — shipped from brief to production.</p>
            <div className="hero-actions"><a className="button button-cobalt" href="#contact">Schedule an Engineering Brief <ArrowRight size={17}/></a><a className="button button-outline" href="#systems">Explore Shipped Systems <ArrowDown size={16}/></a></div>
          </div>
          <CommandCanvas/>
        </div>
      </section>
      <section className="metrics-strip" aria-label="Averix Labs in numbers"><div className="shell metrics-grid">{metrics.map(([value, label]) => <div className="impact" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></section>
      <section className="cap-section" id="capabilities"><div className="section shell">
        <p className="eyebrow"><span>01</span> / CAPABILITIES</p>
        <div className="section-heading"><h2>See what we build.</h2><p>From ERP to voice AI, explore six ways we build software around how your business works.</p></div>
        <div className="cap-layout">
          <div className="cap-picker" role="group" aria-label="Explore capabilities">
            <p>EXPLORE / 06 CAPABILITIES</p>
            {capabilities.map(({ title, icon: Icon }, i) => <button type="button" key={title} onClick={() => setCap(i)} aria-label={`${capabilityLabels[i]}: ${title}`} aria-pressed={cap === i} aria-controls="capability-preview">
              <Icon size={21} aria-hidden="true"/><span>{capabilityLabels[i]}</span><ChevronRight size={16} aria-hidden="true"/>
            </button>)}
            <a href="#contact" className="cap-contact">Discuss your project <ArrowUpRight size={17} aria-hidden="true"/></a>
          </div>
          <p className="sr-only" role="status">{capabilities[cap].title} preview selected.</p>
          <CapabilityPreview selected={cap}/>
        </div>
      </div></section>
      <section className="systems-section" id="systems"><div className="section shell">
        <p className="eyebrow"><span>02</span> / SHIPPED SYSTEMS</p>
        <div className="section-heading" id="case-studies"><h2>Built for production.</h2><p>Seven systems addressing real operational challenges, from inventory at scale to document intelligence.</p></div>
        <div className="showcase-grid">
          <motion.article className="showcase-stage" data-system={project} key={project} initial={{ opacity: 0.88 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
            <div className="showcase-top">
              <span className="showcase-badge"><i/> PRODUCTION SYSTEM</span>
              <span className="showcase-counter">{pad(project + 1)} / {pad(systems.length)}</span>
            </div>
            <div className="showcase-body">
              <div className="showcase-copy">
                <span className="showcase-cat">{currentProject.short}</span>
                <h3>{currentProject.name}</h3>
                <p>{currentProject.desc}</p>
              </div>
              <ProjectArtwork variant={project}/>
            </div>
            <div className="showcase-foot">
              <div className="showcase-stat">
                <strong>{currentProject.stat}</strong>
                <span>{currentProject.label}</span>
              </div>
              <button type="button" className="showcase-cta" onClick={() => dialog.current?.showModal()}>
                View case study <ArrowUpRight size={16}/>
              </button>
            </div>
          </motion.article>
          <aside className="project-index" aria-label="Project index">
            <div className="project-index-head">
              <span>PROJECT INDEX</span>
              <span>{pad(systems.length)} SYSTEMS</span>
            </div>
            <div className="project-index-list">
              {systems.map(({ name, short, icon: Icon }, i) => (
                <button
                  key={name}
                  type="button"
                  className="project-index-item"
                  aria-pressed={project === i}
                  onClick={() => setProject(i)}
                >
                  <span className="project-index-num">{pad(i + 1)}</span>
                  <Icon size={16} className="shrink-0"/>
                  <span className="project-index-meta">
                    <strong>{name}</strong>
                    <small>{short}</small>
                  </span>
                  <ChevronRight size={15} className="ml-auto shrink-0 opacity-60"/>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div></section>
      <section className="delivery" id="delivery"><div className="section shell">
        <p className="eyebrow"><span>03</span> / DELIVERY ENGINE</p>
        <div className="section-heading"><h2>From brief to production,<br className="hidden sm:block"/> with zero guesswork.</h2><p>Five stages with clear outputs, from mapping business rules to deploying and supporting the system.</p></div>
        <div className="stage-tabs" aria-label="Delivery stages">{stages.map(({ name }, i) => <button key={name} type="button" onClick={() => setStage(i)} aria-pressed={stage === i}><span>{pad(i + 1)}</span>{name}</button>)}</div>
        <motion.div className="stage-panel" key={stage} initial={{ opacity: .65, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }}><div><div className="stage-icon"><currentStage.icon size={23}/></div><h3>{currentStage.name}</h3><p>{currentStage.desc}</p></div><div><p className="eyebrow">STAGE OUTPUTS</p><ul>{currentStage.outputs.map(output => <li key={output}><Check size={16}/>{output}</li>)}</ul></div></motion.div>
      </div></section>
      <section className="section shell contact" id="company"><div className="contact-card" id="contact">
        <div><p className="eyebrow"><span>04</span> / CONTACT</p><h2>Ideas made useful.</h2><p>Let’s build your next B2B platform or AI system.</p><div className="contact-links"><a href="tel:+919832560193">+91 98325 60193 <ArrowUpRight size={16}/></a><a href="https://averixlabs.in">averixlabs.in <ArrowUpRight size={16}/></a></div></div>
        <form className="brief-form" onSubmit={submitBrief}><input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off"/><div className="form-grid"><label>Name<input name="name" autoComplete="name" placeholder="Full name" required/></label><label>Company<input name="company" autoComplete="organization" placeholder="Company name" required/></label><label className="form-field-full">Email or Phone<input name="contact" autoComplete="email" placeholder="you@company.com or +91 ..." required/></label><label>System Type<select name="type" defaultValue="" required><option value="" disabled>Select a system</option>{capabilities.map(({ title }) => <option key={title}>{title}</option>)}<option>Other / Not sure yet</option></select></label><label>Timeline<select name="timeline" defaultValue="" required><option value="" disabled>Select a timeline</option>{['As soon as possible', '1–3 months', '3–6 months', 'Exploring options'].map(time => <option key={time}>{time}</option>)}</select></label></div><button type="submit" className="button button-cobalt" disabled={formStatus === 'submitting'}>{formStatus === 'submitting' ? 'Sending…' : <>Send Engineering Brief <ArrowRight size={17}/></>}</button><p className="form-note">We typically respond within one business day.</p>
        {formStatus === 'success' && <p className="form-status form-status-success" role="status"><Check size={16}/>{formMessage}</p>}
        {formStatus === 'error' && <p className="form-status form-status-error" role="alert">{formMessage}</p>}</form>
      </div></section>
    </main>
    <footer className="site-footer"><div className="shell"><div className="footer-grid"><div><Brand/><p>Ideas made useful.</p><div className="footer-socials" aria-label="Averix Labs social links"><a href="https://github.com/averixlabs001" target="_blank" rel="noopener noreferrer" aria-label="Averix Labs on GitHub"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg></a><a href="https://www.linkedin.com/company/145547758/" target="_blank" rel="noopener noreferrer" aria-label="Averix Labs on LinkedIn"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg></a><a href="https://www.instagram.com/averixlabs001?dmpr=M3Jhenp3NnExN2Fh" target="_blank" rel="noopener noreferrer" aria-label="Averix Labs on Instagram"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a></div></div><div><strong>Explore</strong><a href="#capabilities">Capabilities</a><a href="#systems">Shipped Systems</a></div><div><strong>Engineering</strong><a href="#delivery">Delivery Engine</a><a href="#delivery" onClick={() => setStage(3)}>Security &amp; Architecture</a></div><div><strong>Get in touch</strong><a href="#contact">Contact</a><a href="https://averix-labs.vercel.app">averix-labs.vercel.app</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Averix Labs. All rights reserved.</span><a href="#top">Back to top ↑</a></div></div></footer>
    <dialog ref={dialog} aria-labelledby="case-title" className="case-dialog" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}><div className="case-content"><div className="flex items-center justify-between gap-4"><span className="eyebrow">INTERACTIVE PRODUCT CLONE / {pad(project + 1)}</span><button type="button" className="icon-button" aria-label="Close interactive demo" onClick={() => dialog.current?.close()}><X size={21}/></button></div><h2 id="case-title">{currentProject.name}</h2><p className="system-category">{currentProject.category}</p><p>{currentProject.desc}</p><Suspense fallback={<div className="rounded-lg border border-slate-200 p-6 text-sm text-slate-500">Loading interactive product sandbox…</div>}><SystemDemo key={project} index={project}/></Suspense><div className="mt-4 flex flex-wrap items-center justify-between gap-3"><span className="text-xs font-mono text-slate-500">Interactive front-end sandbox · Simulated live data</span><a className="button button-cobalt" href="#contact" onClick={() => dialog.current?.close()}>Build a system like this <ArrowRight size={16}/></a></div></div></dialog>
  </MotionConfig>
}
