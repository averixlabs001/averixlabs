import { motion, useReducedMotion } from 'motion/react'

const systemNames = ['Boltman', 'Restaurant AI', 'GasFlow', 'ResourceFlow', 'MyBuddy', 'StudyAI', 'Rent Easy']

const projectWorkflowLabels = [
  ['Branch stock', 'Dealer quote', 'GST invoice'],
  ['CCTV feed', 'Detect activity', 'Flag delays'],
  ['Cylinder stock', 'Dealer ledger', 'GST billing'],
  ['Team load', 'Sprint plan', 'Delivery forecast'],
  ['Due tasks', 'Job queue', 'Run automation'],
  ['Upload PDF', 'OCR + Gemini', 'Study materials'],
  ['Filter homes', 'Verified listing', 'Contact owner'],
]

function ArtworkSignal({ points, delay = 0 }: { points: [number, number][]; delay?: number }) {
  return (
    <motion.circle
      r="4"
      fill="currentColor"
      stroke="none"
      initial={{ opacity: 0, cx: points[0][0], cy: points[0][1] }}
      animate={{ opacity: [0, 1, 1, 0], cx: points.map(([x]) => x), cy: points.map(([, y]) => y) }}
      transition={{ duration: 0.85, delay, ease: 'linear' }}
    />
  )
}

function BoltmanWorkflow({ surface, active }: { surface: string; active: boolean }) {
  const branches = [
    { name: 'Warehouse', width: 72 },
    { name: 'Retail branch', width: 45 },
  ]
  return (
    <>
      <g strokeWidth="2">
        <path d="M210 148v21H126v18m-5-5 5 5 5-5M197 224h23m-6-6 6 6-6 6" stroke="#a6f3df" />
        <rect x="67" y="36" width="286" height="112" rx="14" fill={surface} />
        <path d="M67 76h286" strokeOpacity=".35" />
        <circle cx="96" cy="56" r="13" fill="#b9dbff" fillOpacity=".12" strokeOpacity=".6" />
        <path
          d="m99 48-5 5 2 4 4 1 5-5c1 6-3 10-8 10l-6 6-4-4 6-6c-1-6 1-10 6-11Z"
          transform="translate(15 8) scale(.84)"
          strokeWidth="1.6"
        />
        {branches.map(({ name, width }, i) => {
          const y = 94 + i * 28
          return (
            <g key={name}>
              <path d={`M88 ${y + 4}v-8l8-5 8 5v8zM93 ${y + 4}v-5h6v5`} strokeWidth="1.5" />
              <rect x="224" y={y - 4} width="88" height="7" rx="3.5" fill="#b9dbff" fillOpacity=".18" stroke="none" />
              <motion.rect
                x="224"
                y={y - 4}
                width={width}
                height="7"
                rx="3.5"
                fill="currentColor"
                stroke="none"
                initial={active ? { width: 0 } : false}
                animate={{ width }}
                transition={{ duration: 0.55, delay: i * 0.16, ease: 'easeOut' }}
              />
              <circle cx="329" cy={y} r="3.5" fill="#a6f3df" stroke="none" />
              <text x="114" y={y + 5} fill="#eef6ff" stroke="none" fontSize="15">
                {name}
              </text>
            </g>
          )
        })}
        <rect x="48" y="187" width="149" height="71" rx="12" fill={surface} />
        <rect x="221" y="187" width="151" height="71" rx="12" fill={surface} stroke="#a6f3df" />
        <path d="M65 207h13l6 6v20H65zm13 0v6h6m-14 6h9m-9 6h9" strokeWidth="1.5" />
        <circle cx="245" cy="221" r="11" stroke="#a6f3df" />
        <motion.path
          d="m240 221 4 4 6-7"
          stroke="#a6f3df"
          initial={active ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.65, duration: 0.3 }}
        />
        {active && (
          <g color="#a6f3df">
            <ArtworkSignal points={[[210, 148], [210, 169], [126, 169], [126, 187]]} delay={0.45} />
            <ArtworkSignal points={[[198, 224], [220, 224]]} delay={1.15} />
          </g>
        )}
      </g>
      <g fill="#f5f9ff" stroke="none" fontWeight="650">
        <text x="117" y="62" fontSize="18">Branch stock</text>
        <text x="93" y="225" fontSize="16">Dealer quote</text>
        <text x="264" y="225" fontSize="16">GST invoice</text>
      </g>
    </>
  )
}

function ProjectWorkflowSteps({ steps, surface, active }: { steps: string[]; surface: string; active: boolean }) {
  return (
    <g transform="translate(28 225)">
      <path d="M110 22h10m-4-4 4 4-4 4m116-4h10m-4-4 4 4-4 4" strokeWidth="1.6" />
      {steps.map((step, index) => (
        <g key={step} transform={`translate(${index * 122} 0)`}>
          <rect width="108" height="44" rx="9" fill={surface} strokeOpacity={index === 2 ? 1 : 0.64} />
          {active && (
            <motion.rect
              width="108"
              height="44"
              rx="9"
              fill="currentColor"
              stroke="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.22, 0] }}
              transition={{ delay: 0.65 + index * 0.43, duration: 0.75 }}
            />
          )}
          <text x="54" y="27" textAnchor="middle" fontSize="13.5" fontWeight="650" fill="#f5f9ff" stroke="none">
            {step}
          </text>
        </g>
      ))}
    </g>
  )
}

export function ProjectArtwork({ variant }: { variant: number }) {
  const reducedMotion = useReducedMotion()
  const active = !reducedMotion
  const glass = 'url(#project-glass)'
  const solid = 'url(#project-solid)'
  const accent = ['#fde68a', '#9ff5dc', '#bae6fd', '#d0c7ff', '#e9d5ff', '#c7d2fe', '#99f6e4'][variant] || '#b9dbff'
  const solidTop = ['#2b3448', '#155449', '#1d5fb8', '#3545a8', '#44208a', '#393bb3', '#13635c'][variant] || '#355fc2'
  const solidBot = ['#171e2c', '#092c27', '#0e3475', '#1a236b', '#1e0e47', '#1e206e', '#083633'][variant] || '#132f80'

  const scenes = [
    <BoltmanWorkflow key="boltman" surface={solid} active={active} />,
    // Restaurant AI: computer vision over a floor plan.
    <g key="restaurant">
      <rect x="54" y="53" width="312" height="190" rx="18" fill={solid} />
      <path d="M54 83h312M73 68h2m9 0h2m9 0h2M245 102v119M265 112h79v39h-79zm0 58h79v36h-79z" opacity=".65" strokeWidth="2" />
      {[[110, 125], [190, 125], [110, 190], [190, 190]].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <circle r="16" fill={glass} />
          <path d="M-22-12v-10h10m24 0h10v10m0 24v10h-10m-24 0h-10V12" strokeWidth="2" />
          <circle r="3" fill="currentColor" />
        </g>
      ))}
      <motion.g
        initial={active ? { y: -59 } : false}
        animate={active ? { y: [-59, 61, 0] } : { y: 0 }}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
      >
        <path d="M66 155h286" strokeOpacity=".8" />
        <path d="M66 151h286v8H66z" fill="currentColor" opacity=".11" />
      </motion.g>
      <g fill="#f5f9ff" stroke="none" fontSize="15" fontWeight="650">
        <text x="116" y="74">Dining room camera</text>
        <text x="277" y="136">Kitchen</text>
        <text x="282" y="194">Queue</text>
      </g>
    </g>,
    // GasFlow: cylinders and distributor route.
    <g key="gasflow">
      <path d="M56 218h256c40 0 57-28 57-52v-30" strokeDasharray="4 7" />
      <circle cx="369" cy="132" r="7" fill={glass} />
      {[[83, 96, 0.87], [173, 68, 1.14], [281, 106, 0.77]].map(([x, y, scale], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
          <path d="M20 29V14h46v15M33 14V3h20v11" fill={solid} />
          <path d="M12 63c0-20 12-30 31-30s31 10 31 30v74c0 9-14 16-31 16s-31-7-31-16Z" fill={solid} />
          <path d="M12 73c15 11 47 11 62 0v29c-15 11-47 11-62 0z" fill="currentColor" fillOpacity=".25" />
          <text x="43" y="95" textAnchor="middle" fontSize="14" fontWeight="700" stroke="none" fill="#fff">
            {i === 2 ? 'EMPTY' : 'FULL'}
          </text>
          <path d="M26 134V113" opacity=".55" />
        </g>
      ))}
      <text x="210" y="53" textAnchor="middle" stroke="none" fill="#f5f9ff" fontSize="17" fontWeight="650">
        LPG cylinder inventory
      </text>
      {active && (
        <ArtworkSignal
          points={[[56, 218], [141, 218], [226, 218], [312, 218], [344, 211], [363, 191], [369, 166], [369, 132]]}
          delay={0.35}
        />
      )}
    </g>,
    // ResourceFlow: capacity timeline and utilization ring.
    <g key="resourceflow">
      <rect x="50" y="60" width="306" height="176" rx="16" fill={solid} />
      <path d="M121 117v97m37-97v97m37-97v97m37-97v97m37-97v97m37-97v97" opacity=".5" />
      {[[127, 125, 87], [167, 148, 105], [144, 171, 62], [199, 194, 70]].map(([x, y, w], i) => (
        <g key={y}>
          <path d={`M70 ${y + 5}h29`} opacity=".55" />
          <motion.rect
            x={x}
            y={y}
            width={w}
            height="11"
            rx="5.5"
            fill={glass}
            initial={active ? { width: 0 } : false}
            animate={{ width: w }}
            transition={{ duration: 0.65, delay: i * 0.13, ease: 'easeOut' }}
          />
        </g>
      ))}
      <circle cx="326" cy="114" r="49" fill={solid} />
      <circle cx="326" cy="114" r="31" strokeWidth="6" opacity=".28" />
      <motion.path
        d="M326 83a31 31 0 1 1-26 48"
        strokeWidth="6"
        initial={active ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.48, ease: 'easeOut' }}
      />
      <g fill="#f5f9ff" stroke="none" fontWeight="650">
        <text x="70" y="93" fontSize="19">Sprint capacity</text>
        <text x="326" y="119" textAnchor="middle" fontSize="14">Load</text>
      </g>
    </g>,
    // MyBuddy: workers linked through an automation hub.
    <g key="mybuddy">
      <ellipse cx="210" cy="151" rx="150" ry="97" strokeDasharray="3 7" opacity=".5" />
      <path d="M94 96l116 55 116-55M94 207l116-56 116 56M210 151V54" strokeWidth="2" />
      {active && (
        <>
          <ArtworkSignal points={[[114, 105], [172, 133]]} delay={0.12} />
          <ArtworkSignal points={[[305, 106], [248, 133]]} delay={0.32} />
          <ArtworkSignal points={[[170, 170], [113, 198]]} delay={0.85} />
          <ArtworkSignal points={[[250, 170], [307, 198]]} delay={1.02} />
        </>
      )}
      {[[94, 96], [326, 96], [94, 207], [326, 207], [210, 54]].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <circle r="21" fill={solid} />
          <path d="M-8-5H8M-8 1H8M-8 7H3" strokeWidth="2" />
        </g>
      ))}
      <path d="m210 100 44 25v52l-44 26-44-26v-52z" fill={solid} strokeWidth="2" />
      <path d="m216 116-24 31h18l-6 20 25-29h-18z" fill="currentColor" />
      <g fill="#f5f9ff" stroke="none" textAnchor="middle" fontSize="15" fontWeight="650">
        <text x="210" y="188">Queue</text>
        <text x="94" y="61">Utility autopay</text>
        <text x="326" y="61">Service bookings</text>
        <text x="94" y="245">Worker</text>
        <text x="326" y="245">Worker</text>
      </g>
    </g>,
    // StudyAI: document extraction into structured study material.
    <g key="studyai">
      <rect x="65" y="68" width="123" height="166" rx="11" fill={glass} opacity=".52" />
      <path d="M81 51h86l35 35v118a10 10 0 0 1-10 10H81a10 10 0 0 1-10-10V61a10 10 0 0 1 10-10Z" fill={solid} />
      <path d="M167 51v35h35M91 118h82m-82 18h82m-82 18h62m-62 18h76" opacity=".85" />
      <text x="91" y="101" stroke="none" fill="#f5f9ff" fontSize="18" fontWeight="650">Source PDF</text>
      <path d="M202 133h35v-71h23m-23 47h23m-23 46h23m-23 46h23v-1m-23-67v68" strokeDasharray="4 5" />
      {active && (
        <motion.path
          d="M91 114h81"
          strokeWidth="2"
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: [0, 64], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
        />
      )}
      {['Summaries', 'Flashcards', 'Mind maps', 'Assessments'].map((label, i) => (
        <g key={label} transform={`translate(260 ${45 + i * 46})`}>
          <motion.g
            initial={active ? { opacity: 0.22, x: -6 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.6 + i * 0.14 }}
          >
            <rect width="118" height="35" rx="8" fill={solid} />
            <text x="59" y="23" textAnchor="middle" fontSize="15" fontWeight="650" stroke="none" fill="#f5f9ff">
              {label}
            </text>
          </motion.g>
        </g>
      ))}
    </g>,
    // Rent Easy: map markers and a verified property listing.
    <g key="renteasy">
      <rect x="52" y="59" width="260" height="178" rx="17" fill={solid} />
      <path d="m53 154 69-31 61 17 129-49m-260 94 71-29 59 19 130-49M100 60l45 176m32-176 44 177m37-177 40 140" strokeWidth="2.5" opacity=".5" />
      {[[104, 104], [177, 175], [216, 98]].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <motion.g
            initial={active ? { y: -13, opacity: 0.2 } : false}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.18, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <path d="M0 25c-10-12-16-20-16-27a16 16 0 0 1 32 0c0 7-6 15-16 27Z" fill={solid} />
            <circle cy="-2" r="5" fill="currentColor" />
          </motion.g>
        </g>
      ))}
      <rect x="242" y="121" width="122" height="112" rx="13" fill={solid} />
      <rect x="254" y="133" width="98" height="54" rx="7" fill={glass} />
      <path d="m286 156 17-14 17 14m-30-3v21h26v-21m-17 21v-12h8v12" strokeWidth="2" />
      <circle cx="340" cy="209" r="11" fill="currentColor" />
      <motion.path
        d="m335 209 3 3 6-6"
        stroke="#143377"
        strokeWidth="2"
        initial={active ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.88, duration: 0.38 }}
      />
      <g stroke="none" fill="#f5f9ff" fontSize="17" fontWeight="650">
        <text x="70" y="85">Listing map</text>
        <text x="256" y="215">Verified</text>
      </g>
    </g>,
  ]

  return (
    <div className="iso-stage">
      <svg
        key={variant}
        className="iso-svg"
        viewBox="0 0 420 300"
        role="img"
        aria-label={`${systemNames[variant]} workflow: ${projectWorkflowLabels[variant].join(', then ')}`}
      >
        <defs>
          <linearGradient id="project-glass" x2="1" y2="1">
            <stop stopColor={accent} stopOpacity=".46" />
            <stop offset="1" stopColor={accent} stopOpacity=".08" />
          </linearGradient>
          <linearGradient id="project-solid" x2="1" y2="1">
            <stop stopColor={solidTop} />
            <stop offset="1" stopColor={solidBot} />
          </linearGradient>
          <radialGradient id="project-glow">
            <stop stopColor={accent} stopOpacity=".28" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="210" cy="151" rx="205" ry="140" fill="url(#project-glow)" />
        <path d="M36 45V29h16m316 0h16v16m0 210v16h-16m-316 0H36v-16" fill="none" stroke={accent} strokeOpacity=".5" />
        <g color={accent} stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {variant === 0 ? (
            scenes[0]
          ) : (
            <>
              <g transform="translate(16 -9) scale(.92 .91)">{scenes[variant]}</g>
              <ProjectWorkflowSteps steps={projectWorkflowLabels[variant]} surface={solid} active={active} />
            </>
          )}
        </g>
      </svg>
    </div>
  )
}
