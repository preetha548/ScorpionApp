import { useState } from 'react'

type IconName = 'mark' | 'arrow' | 'down' | 'layers' | 'moon' | 'globe' | 'activity' | 'menu' | 'close'

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    mark: <><path d="M12 11c-1-2-4-2-5 0l-1 4 3 3h6l3-3-1-4c-1-2-4-2-5 0Zm0 7v2c0 2 4 2 5 0s-1-4 1-5M7 12 4 9 2 10l1 3 3 1m11-2 3-3 2 1-1 3-3 1M7 15l-4 2m5 0-3 3m12-5 4 2m-5 0 3 3M12 11V6l2-3 3 1-1 2" /></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    down: <path d="M12 4v15m-6-6 6 6 6-6" />,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></>,
    moon: <path d="M20.5 15.2A9 9 0 0 1 8.8 3.5 9 9 0 1 0 20.5 15.2ZM16 3v5m-2.5-2.5h5M21 8v4m-2-2h4" />,
    globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
    activity: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

const navigation = [
  ['Overview', 'overview'],
  ['Anatomy', 'anatomy'],
  ['Species', 'species'],
  ['Field Notes', 'field-notes'],
]

const stats: { icon: IconName; value: string; label: string }[] = [
  { icon: 'layers', value: '2,500+', label: 'Known species' },
  { icon: 'moon', value: 'Nocturnal', label: 'Most active at night' },
  { icon: 'globe', value: '6 continents', label: 'Native range' },
  { icon: 'activity', value: '430 million', label: 'Years of evolution' },
]

const parts = [
  { name: 'Pedipalps', text: 'The familiar pincers grasp prey and help the scorpion sense its surroundings. Their size and shape vary widely among species.', x: 119, y: 330 },
  { name: 'Prosoma', text: 'The front body region carries the eyes, mouthparts, pincers, and four pairs of walking legs under a protective carapace.', x: 219, y: 255 },
  { name: 'Mesosoma', text: 'The broad, segmented abdomen houses the book lungs and other organs. On its underside, comb-like pectines sense textures and chemicals.', x: 219, y: 183 },
  { name: 'Metasoma & telson', text: 'The five-segment tail ends in the telson, which contains the venom glands and a curved stinger used for defense and subduing prey.', x: 280, y: 70 },
]

const species = [
  { name: 'Emperor scorpion', latin: 'Pandinus imperator', region: 'West Africa', text: 'A large, dark scorpion with broad pincers. It inhabits humid forests and savannas, sheltering in burrows or beneath leaf litter.' },
  { name: 'Arizona bark scorpion', latin: 'Centruroides sculpturatus', region: 'Southwestern North America', text: 'A slender, pale scorpion that climbs bark and rock faces. It shelters in crevices by day and emerges after dark.' },
  { name: 'Giant desert hairy scorpion', latin: 'Hadrurus arizonensis', region: 'Sonoran and Mojave deserts', text: 'One of the largest scorpions in North America. The fine hairs along its body and limbs help it detect vibrations.' },
]

const notes = [
  { title: 'A glow in the dark', text: 'Compounds in the outer layer of a scorpion’s exoskeleton fluoresce blue-green under ultraviolet light. A freshly molted scorpion glows much less until its new exoskeleton hardens.' },
  { title: 'Life after sunset', text: 'Many species spend the day beneath stones, bark, or in burrows. At night they rely on vibration-sensitive hairs and sensory organs to navigate and find prey.' },
  { title: 'Observe without disturbing', text: 'Give wild scorpions room, keep your hands out of crevices, and leave rocks and logs as you found them. A photograph is a good way to record a sighting without handling the animal.' },
]

const wrap = 'mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-[5.55%]'
const eyebrow = 'font-mono text-sm font-semibold uppercase tracking-[0.17em]'

function Plate({ active }: { active: number }) {
  const legs = [
    'M200 260 Q170 258 149 240 L120 222 82 230 61 260',
    'M193 247 Q163 237 150 216 L121 193 82 185 59 204',
    'M191 231 Q160 215 151 189 L135 165 101 143 71 148',
    'M191 212 Q171 194 169 165 L153 139 132 111 100 102',
  ]
  return <svg role="img" aria-label={`Scorpion diagram highlighting ${parts[active].name}`} viewBox="0 0 440 385" className="mx-auto h-auto w-full max-w-[440px]">
    <defs>
      <pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0v22" fill="none" stroke="#a47c58" strokeOpacity=".34" strokeWidth=".7" /></pattern>
      <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5 5 0" stroke="#795137" strokeOpacity=".42" strokeWidth=".7" /></pattern>
    </defs>
    <rect width="440" height="385" fill="url(#grid)" />
    <circle cx="220" cy="203" r="143" fill="none" stroke="#9e7653" strokeOpacity=".5" strokeDasharray="3 6" />
    <path d="M220 13v358M25 203h390" stroke="#9e7653" strokeOpacity=".5" strokeDasharray="4 5" />
    <g fill="#e5ccb0" stroke="#5a3926" strokeWidth="2.1" strokeLinejoin="round">
      {[false, true].map((mirror) => <g key={String(mirror)} transform={mirror ? 'translate(440 0) scale(-1 1)' : undefined}>
        {legs.map((leg) => <path key={leg} d={leg} fill="none" strokeWidth="4.3" strokeLinecap="round" />)}
        <path d="M198 259q-26 1-47 24l-23 19 9 16 22-12 42-28Z" />
        <path d="M140 300q-24 0-41 15-13 11-6 24 6 12 19 12 17-2 26-17 1 13-10 27 29-14 23-36-3-11-11-25Zm-35 36q-8-10-5-20-21 9-23 34 9-11 28-14Z" />
        <path d="M140 300q-24 0-41 15-13 11-6 24 6 12 19 12 17-2 26-17 1 13-10 27 29-14 23-36-3-11-11-25Z" fill="url(#hatch)" />
      </g>)}
      <path d="M206 152q-13-24-6-44 6-19 21-25l9 13q-21 13-6 43Z" />
      <path d="M216 98q-2-19 17-33l15 9q-13 12-16 23Z" />
      <path d="M232 69q13-17 32-14l5 15q-15 1-23 9Z" />
      <path d="M261 56q16-5 29 5l-5 14-19-4Z" />
      <path d="M288 62q16 3 21 17l-9 9-15-13Z" />
      <path d="M303 79q23 4 20 29-6-12-18-15l-7-8Z" />
      <path d="M220 130c-23 0-34 31-37 66-5 42 7 84 37 87 30-3 42-45 37-87-3-35-14-66-37-66Z" />
      {[146, 162, 179, 196, 214, 232].map((y, i) => <path key={y} d={`M${[199,191,187,184,183,186][i]} ${y} Q220 ${y + 15} ${440 - [199,191,187,184,183,186][i]} ${y}`} fill="none" />)}
      <path d="M189 246q31 14 62 0-6 30-31 37-24-7-31-37Z" />
      <path d="M220 130c-23 0-34 31-37 66-5 42 7 84 37 87 30-3 42-45 37-87-3-35-14-66-37-66Z" fill="url(#hatch)" />
    </g>
    <g fill="#5a3926"><circle cx="215" cy="262" r="2.3" /><circle cx="225" cy="262" r="2.3" /></g>
    {parts.map((part, i) => <g key={part.name}>
      {i === active && <circle cx={part.x} cy={part.y} r="16" fill="none" stroke="#a14324" strokeWidth="1.5" />}
      <circle cx={part.x} cy={part.y} r="10" fill={i === active ? '#a14324' : '#f9eddb'} stroke="#a14324" strokeWidth="1.2" />
      <text x={part.x} y={part.y + 4} textAnchor="middle" fill={i === active ? '#fff7ed' : '#70351f'} fontSize="11" fontFamily="monospace" fontWeight="bold">{i + 1}</text>
    </g>)}
  </svg>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('overview')
  const [activePart, setActivePart] = useState(0)
  const [activeSpecies, setActiveSpecies] = useState(0)
  const [imageFailed, setImageFailed] = useState(false)

  function goTo(section: string) {
    setActiveSection(section)
    setMenuOpen(false)
  }

  return (
    <div className="bg-paper text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:bg-paper focus:px-4 focus:py-3">Skip to content</a>
      <header className="sticky top-0 z-20 border-b border-[#493127] bg-[#1b130f] text-[#f8ead9]">
        <div className={`${wrap} relative flex min-h-[72px] items-center justify-between gap-6`}>
          <a href="#overview" onClick={() => goTo('overview')} className="flex min-h-11 items-center gap-3" aria-label="Scorpion Field Guide home">
            <span className="grid size-9 place-items-center border border-[#79513e] text-ember"><Icon name="mark" size={23} /></span>
            <span className="font-display text-[23px] leading-none font-extrabold tracking-[0.085em]">SCORPION</span>
          </a>
          <nav aria-label="Main navigation" id="main-navigation" className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-[#493127] bg-[#1b130f] px-5 py-3 md:static md:flex md:min-h-[72px] md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0`}>
            {navigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => goTo(id)} aria-current={activeSection === id ? 'location' : undefined} className={`flex min-h-11 items-center border-b-2 text-sm font-semibold transition-colors hover:text-ember ${activeSection === id ? 'border-ember text-ember' : 'border-transparent text-[#e3cdbb]'}`}>{label}</a>)}
          </nav>
          <span className={`${eyebrow} hidden items-center gap-2.5 text-[#dfb7a0] lg:flex`}><span className="size-1.5 rounded-full bg-ember" /> Field Guide <span className="text-ember">/ 01</span></span>
          <button type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)} className="grid size-11 place-items-center text-ember md:hidden"><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
      </header>

      <main id="main">
        <section id="overview" aria-labelledby="hero-title" className="relative isolate flex min-h-[630px] scroll-mt-[72px] items-center overflow-hidden bg-[#160e0a] text-[#fff2df] sm:min-h-[610px] lg:min-h-[626px]">
          {!imageFailed ? <img src={`${import.meta.env.BASE_URL}scorpion.webp`} onError={() => setImageFailed(true)} alt="An emperor scorpion with raised tail on rocky ground" className="absolute inset-y-0 right-0 h-full w-full object-cover object-[64%_top] sm:w-[89%] sm:object-[center_29%] lg:w-[82%] lg:object-[center_24%]" fetchPriority="high" /> : <div className="absolute right-5 bottom-18 z-1 flex items-center justify-center text-[#ba7455] sm:inset-y-0 sm:right-0 sm:w-1/2"><Icon name="mark" size={150} /></div>}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#160e0af7_0%,#160e0ad9_38%,#160e0a60_76%,#160e0a30_100%)] sm:bg-[linear-gradient(90deg,#160e0a_0%,#160e0af5_16%,#160e0acc_31%,#160e0a16_66%,transparent_100%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#160e0ad9_0%,transparent_30%)]" />
          <div className={`${wrap} relative pt-10 pb-23 lg:pt-2 lg:pb-14`}>
            <div className={`${eyebrow} mb-6 flex items-center gap-3 text-ember`}><span className="h-px w-8 bg-ember" /> The Arachnid Field Guide</div>
            <h1 id="hero-title" className="font-display text-[clamp(2.85rem,13.5vw,9.8rem)] leading-[0.82] font-extrabold tracking-[-0.018em] uppercase">Scorpion<span className="text-ember">.</span></h1>
            <p className="mt-7 max-w-[28rem] text-[17px] leading-[1.65] text-[#ebd7c6] sm:text-[18px]">Ancient survivors. Nocturnal hunters. Get to know one of the most remarkable arachnids on Earth.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#anatomy" onClick={() => goTo('anatomy')} className="inline-flex min-h-12 items-center gap-4 bg-ember px-5 text-sm font-bold text-[#26130b] transition-colors hover:bg-[#ffad85]">Explore Anatomy <Icon name="arrow" size={18} /></a>
              <a href="#species" onClick={() => goTo('species')} className="inline-flex min-h-12 items-center gap-3 border border-[#c28c71] bg-[#1d130e]/75 px-5 text-sm font-semibold transition-colors hover:bg-[#4a3024]">View Species</a>
            </div>
          </div>
          <div className={`${wrap} pointer-events-none absolute inset-x-0 bottom-5 flex items-end justify-between gap-3`}>
            <a href="#anatomy" aria-label="Scroll to anatomy" onClick={() => goTo('anatomy')} className={`${eyebrow} pointer-events-auto flex min-h-11 items-center gap-2 text-[#f0c6ac] transition-colors hover:text-ember`}><Icon name="down" size={15} /><span className="hidden sm:inline">Scroll to explore</span></a>
            <p className="border-l border-ember bg-[#1a100bbd] px-3 py-1.5 text-right font-mono text-xs tracking-[0.09em] text-[#ffdec9] uppercase"><span className="mr-2 text-ember">Fig. 01</span> <i className="normal-case">Pandinus imperator</i><span className="sr-only">, illustrative image</span></p>
          </div>
        </section>

        <section aria-label="Scorpions at a glance" className="border-y border-[#523327] bg-[#2a1c15] text-[#f9e9d7]">
          <dl className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>
            {stats.map(({ icon, value, label }, i) => <div key={label} className={`flex min-h-[101px] flex-col justify-center gap-2 py-4 sm:flex-row sm:items-center sm:justify-start sm:gap-4 lg:min-h-[112px] ${i % 2 ? 'border-l border-[#604033] pl-4 sm:pl-8' : ''} ${i === 2 ? 'lg:border-l lg:border-[#604033] lg:pl-8' : ''} ${i > 1 ? 'border-t border-[#604033] lg:border-t-0' : ''}`}>
              <span className="grid size-10 shrink-0 place-items-center border border-[#7c5140] text-ember sm:size-11"><Icon name={icon} size={22} /></span>
              <div><dt className="font-display text-2xl leading-tight font-bold tracking-[0.025em] uppercase sm:text-[26px]">{value}</dt><dd className="text-sm text-[#debdab]">{label}</dd></div>
            </div>)}
          </dl>
        </section>

        <section id="anatomy" className={`${wrap} grid scroll-mt-[72px] gap-10 pt-16 pb-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[9%] lg:pt-[68px] lg:pb-23`}>
          <div>
            <p className={`${eyebrow} mb-4 flex items-center gap-3 text-rust`}><span className="h-px w-7 bg-rust" /> 01 / Anatomy</p>
            <h2 className="font-display text-[clamp(3.1rem,7vw,5.3rem)] leading-[0.92] font-extrabold uppercase">Built to <span className="text-rust">survive.</span></h2>
            <p className="mt-5 max-w-[29rem] text-base leading-7 text-[#654a3b]">A scorpion’s silhouette is unmistakable. Look closer at the structures that help it sense, hunt, and defend itself.</p>
            <div className="mt-7 divide-y divide-[#d6bda8] border-y border-[#d6bda8]">
              {parts.map((part, i) => <div key={part.name}>
                <button type="button" aria-expanded={activePart === i} aria-controls={`part-${i}`} onClick={() => setActivePart(i)} className="group flex min-h-[52px] w-full items-center gap-3 text-left text-base font-bold hover:text-rust"><span className={`grid size-7 shrink-0 place-items-center border font-mono text-xs ${activePart === i ? 'border-rust bg-rust text-white' : 'border-[#b48870] text-rust'}`}>0{i + 1}</span>{part.name}<span aria-hidden="true" className="ml-auto font-mono text-rust">{activePart === i ? '−' : '+'}</span></button>
                <p id={`part-${i}`} hidden={activePart !== i} className="max-w-[29rem] pb-4 pl-10 text-sm leading-6 text-[#654a3b]">{part.text}</p>
              </div>)}
            </div>
          </div>
          <figure className="self-start border border-[#d5b79e] bg-[#ead6bd] p-4 sm:p-6">
            <figcaption className="flex flex-wrap justify-between gap-2 border-b border-[#c8a688] pb-3 font-mono text-xs font-semibold tracking-[0.14em] text-[#734329] uppercase"><span>Plate 01 / Scorpiones</span><span>Dorsal view</span></figcaption>
            <Plate active={activePart} />
          </figure>
        </section>

        <section id="species" className="scroll-mt-[72px] border-y border-[#d6bda8] bg-[#ebdbca] py-16 lg:py-20">
          <div className={wrap}>
            <p className={`${eyebrow} mb-4 flex items-center gap-3 text-rust`}><span className="h-px w-7 bg-rust" /> 02 / Species</p>
            <h2 className="font-display text-[clamp(3rem,7vw,5.2rem)] leading-[0.92] font-extrabold uppercase">Meet the scorpions.</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#654a3b]">From humid forests to dry desert valleys, scorpions make a living in remarkably different ways.</p>
            <div className="mt-8 grid gap-3 md:grid-cols-3">
              {species.map((item, i) => <button key={item.name} type="button" aria-pressed={i === activeSpecies} aria-controls="species-profile" onClick={() => setActiveSpecies(i)} className={`min-h-28 border p-5 text-left transition-colors ${activeSpecies === i ? 'border-[#884023] bg-[#884023] text-[#fff3e3]' : 'border-[#c5a68e] bg-paper hover:border-rust'}`}><span className="block font-mono text-xs tracking-widest uppercase">Specimen 0{i + 1}</span><span className="mt-2 block text-lg font-bold">{item.name}</span><i className="text-sm">{item.latin}</i></button>)}
            </div>
            <div id="species-profile" aria-live="polite" className="mt-3 border border-[#c5a68e] bg-paper px-5 py-5"><p className={`${eyebrow} text-rust`}>{species[activeSpecies].region}</p><p className="mt-2 max-w-2xl leading-7 text-[#654a3b]">{species[activeSpecies].text}</p></div>
          </div>
        </section>

        <section id="field-notes" className={`${wrap} scroll-mt-[72px] py-16 lg:py-20`}>
          <p className={`${eyebrow} mb-4 flex items-center gap-3 text-rust`}><span className="h-px w-7 bg-rust" /> 03 / Field Notes</p>
          <h2 className="font-display text-[clamp(3rem,7vw,5.2rem)] leading-[0.92] font-extrabold uppercase">After dark.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {notes.map(({ title, text }, i) => <article key={title} className="border-t border-rust bg-[#ebdbca] p-5"><span className={`${eyebrow} text-rust`}>Note 0{i + 1}</span><h3 className="mt-3 text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#654a3b]">{text}</p></article>)}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#493127] bg-[#1b130f] text-[#f8ead9]">
        <div className={`${wrap} flex min-h-20 flex-wrap items-center justify-between gap-3 py-4`}>
          <p className="flex items-center gap-3 text-sm"><span className="text-ember"><Icon name="mark" /></span> Scorpion Field Guide</p>
          <a href="#overview" onClick={() => goTo('overview')} className="flex min-h-11 items-center gap-2 text-sm text-ember hover:underline">Back to top <span className="rotate-180"><Icon name="down" size={16} /></span></a>
        </div>
      </footer>
    </div>
  )
}
