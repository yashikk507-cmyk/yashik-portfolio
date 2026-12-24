import { useEffect, useRef, useState, ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ExternalLink, Menu, X, ArrowDown, Youtube } from 'lucide-react'
import { links } from './config'
import './style.css'

function Btn({ href, icon, children, solid, download }: { href: string; icon: ReactNode; children: ReactNode; solid?: boolean; download?: boolean }) {
  const cls = 'btn' + (solid && href ? ' solid' : '')
  if (!href) return <span className={cls + ' off'} aria-disabled="true">{icon}{children} (add link)</span>
  return <a className={cls} href={href} download={download} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{icon}{children}</a>
}
const Reveal = ({ children, className = '' }: { children: ReactNode; className?: string }) =>
  <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }}>{children}</motion.div>

function Embers() {
  const ref = useRef<HTMLCanvasElement>(null)
  const still = useReducedMotion()
  useEffect(() => {
    const c = ref.current!, g = c.getContext('2d')!
    let id = 0
    const dots = Array.from({ length: innerWidth < 700 ? 30 : 70 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 2.2 + .4, v: Math.random() * .0006 + .0002 }))
    const draw = () => {
      g.clearRect(0, 0, c.width, c.height)
      g.fillStyle = '#ff3b30'; g.shadowColor = '#ff1f1f'; g.shadowBlur = 10
      for (const d of dots) {
        if (!still) d.y = (d.y - d.v + 1) % 1
        g.beginPath(); g.arc(d.x * c.width, d.y * c.height, d.r, 0, 7); g.fill()
      }
      if (!still) id = requestAnimationFrame(draw)
    }
    const resize = () => { c.width = innerWidth; c.height = innerHeight; if (still) draw() }
    const move = (e: PointerEvent) => { const s = document.documentElement.style; s.setProperty('--mx', e.clientX + 'px'); s.setProperty('--my', e.clientY + 'px') }
    resize(); if (!still) draw()
    addEventListener('resize', resize); addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(id); removeEventListener('resize', resize); removeEventListener('pointermove', move) }
  }, [still])
  return <><canvas ref={ref} className="embers" aria-hidden="true" /><div className="cursor" aria-hidden="true" /></>
}

const nav = [['about', 'About'], ['projects', 'Projects'], ['skills', 'Skills'], ['experience', 'Experience'], ['journey', 'Journey'], ['contact', 'Contact']]

type Project = { name: string; tag: string; art: string; text: string; wide?: boolean; points?: string[]; tech: string[]; actions: [string, string][] }
const projects: Project[] = [
  { name: 'DataPilot', tag: 'Live data product', art: 'data', wide: true,
    text: 'DataCleaner / DataPilot is an interactive app for cleaning and analysing datasets.',
    points: ['CSV, Excel and JSON upload', 'Automatic profiling', 'Missing values, duplicates and outliers', 'Data visualisation', 'Ask DataPilot questions in plain language', 'Advanced cleaning controls with preview', 'Cleaned data export', 'Excel workbook and JSON audit report'],
    tech: ['Python', 'Streamlit'],
    actions: [['Live demo', 'https://datacleaner-vkvsxf9hmc3kvfk7seuhjh.streamlit.app'], ['GitHub', 'https://github.com/yashikk507-cmyk/DATA_Cleaner']] },
  { name: 'Plant Disease AI', tag: 'Machine learning project', art: 'leaf',
    text: 'Upload a leaf photo and get the disease, confidence and treatment. Covers 63 distinct plants and 269 disease classes, trained on lab and real field photos, with medicine suggestions.',
    points: ['63 distinct plants, 269 classes', '71.6% held-out field-photo accuracy, top-3 shown', 'Says unknown below 50% confidence instead of guessing', 'Grad-CAM heatmap shows where it looked', 'Works on laptop and phone'],
    tech: ['Python', 'TensorFlow', 'EfficientNetV2B3', 'FastAPI'],
    actions: [['GitHub', 'https://github.com/yashikk507-cmyk/Plant-disease-AI']] },
  { name: 'VoiceCraft AI', tag: 'Local AI voice tool', art: 'voice',
    text: 'Free, fully local Hindi and English text-to-speech with expressive emotion tags and voice cloning. Runs on CPU, no API key, no credits.',
    points: ['Emotion tags: grave, whispering, angry, excited and more', 'Voice cloning from a short clean reference', 'Long scripts split automatically with natural pauses', 'Gradio web UI plus terminal test script'],
    tech: ['Python', 'Chatterbox TTS', 'Gradio', 'Hindi', 'English'],
    actions: [['Live demo', 'https://huggingface.co/spaces/dhimann45/VoiceCraft-Ai'], ['GitHub', 'https://github.com/yashikk507-cmyk/VoiceCraft-AI']] },
  { name: 'Bharat Explains', tag: 'Creative content project', art: 'story', wide: true,
    text: 'Hindi animated storytelling around Hindu mythology: explainers and engaging short videos, created and planned.',
    tech: ['Storytelling', 'Animation', 'Short-form video'], actions: [['YouTube', links.bharatChannel]] },
]

const Art = ({ kind }: { kind: string }) => <div className={'art ' + kind} aria-hidden="true">
  {kind === 'data' && [42, 70, 35, 88, 55, 96, 64, 78].map((h, i) => <i key={i} style={{ height: h * 2 }} />)}
  {kind === 'voice' && Array.from({ length: 28 }, (_, i) => <i key={i} style={{ height: 14 + Math.abs(Math.sin(i * .9)) * 120, animationDelay: i * -.11 + 's' }} />)}
  {kind === 'leaf' && <svg viewBox="0 0 200 120"><path d="M30 95C40 30 110 10 175 20C170 80 110 115 30 95ZM20 105L140 45M70 80L75 48M100 65L135 75" /><rect x="96" y="30" width="40" height="30" /></svg>}
  {kind === 'story' && <b lang="hi">भारत</b>}
</div>

const skills: [string, string[]][] = [['Programming', ['Python']], ['AI and data', ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Data Analysis']], ['Development', ['Streamlit', 'GitHub', 'HTML', 'CSS', 'JavaScript']]]
const journey = [['Foundations', 'Learning Python and working with data.'], ['Building', 'Making practical apps such as DataPilot with Streamlit.'], ['Applying AI', 'Using machine learning on problems like plant disease detection across 63 plants.'], ['Voice AI', 'Building VoiceCraft AI, a free local Hindi and English expressive text-to-speech tool.'], ['Internship', 'Hired as an AI/ML intern at InAmigos in December 2026.'], ['Next', 'Growing as an AI/ML engineer with real-world projects.']]

function App() {
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 900); return () => clearTimeout(t) }, [])
  const resume = links.resume && import.meta.env.BASE_URL + links.resume
  return <MotionConfig reducedMotion="user">
    {loading && <div className="loader" role="status"><span>Yashik.</span></div>}
    <Embers />
    <header>
      <a href="#home" className="logo">Yashik.</a>
      <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'open' : ''}>{nav.map(([id, l]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{l}</a>)}</nav>
    </header>
    {!loading && <main>
      <section id="home" className="hero">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .9 }}>
          <h1>Hi, I’m<br />Yashik.</h1>
          <h2>Building Intelligent Experiences with AI &amp; Code.</h2>
          <p>I’m an aspiring AI/ML engineer passionate about Python, data science and building practical technology that solves real-world problems.</p>
          <div className="row">
            <a className="btn solid" href="#projects"><ArrowDown />View My Projects</a>
            <Btn href={links.github} icon={<Github />}>GitHub</Btn>
            <Btn href={links.linkedin} icon={<Linkedin />}>LinkedIn</Btn>
          </div>
        </motion.div>
        <motion.div className="core" initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }} aria-hidden="true">
          <div className="sun" /><div className="blade" /><div className="blade two" />
          <pre>{`class Yashik:\n    focus = ["AI", "ML", "data"]\n    language = "Python"\n\n    def build(self, problem):\n        return tool_for(problem)`}</pre>
        </motion.div>
      </section>

      <section id="about" className="about">
        <Reveal><h3>About me.</h3>
          <p>I’m Yashik, a developer in India working towards a career in AI and machine learning. I learn best by building: taking a practical problem, writing Python for it and turning it into something people can use.</p>
          <p>My interests are machine learning, data science and data analysis. I keep experimenting with emerging technology, from data tools to offline speech.</p>
        </Reveal>
        <div className="hang" aria-hidden="true"><div className="badge"><b>Y</b><span>Aspiring AI/ML Engineer</span></div></div>
      </section>

      <section id="projects">
        <Reveal><h3>Featured projects.</h3></Reveal>
        <div className="grid">{projects.map(p => <Reveal key={p.name} className={'card' + (p.wide ? ' wide' : '')}>
          <Art kind={p.art} />
          <div className="body">
            <span className="tag">{p.tag}</span><h4>{p.name}</h4><p>{p.text}</p>
            {p.points && <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>}
            <div className="chips">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
            <div className="row">{p.actions.map(([l, h], i) => <Btn key={l} href={h} solid={i === 0} icon={l === 'GitHub' ? <Github /> : l === 'YouTube' ? <Youtube /> : <ExternalLink />}>{l}</Btn>)}</div>
          </div>
        </Reveal>)}</div>
        <p className="more">Also on GitHub: <a href={links.github + '/EXAM-SATHI-AI'} target="_blank" rel="noreferrer">Exam Sathi AI</a>, a multilingual student learning assistant, and <a href={links.github + '/student-performance-predictor'} target="_blank" rel="noreferrer">Student Performance Predictor</a>.</p>
      </section>

      <section id="skills">
        <Reveal><h3>Skills and technologies.</h3>
          {skills.map(([g, list]) => <div className="skill" key={g}><h4>{g}</h4><div className="chips">{list.map(s => <span key={s}>{s}</span>)}</div></div>)}
        </Reveal>
      </section>

      <section id="experience">
        <Reveal><h3>Experience and activities.</h3></Reveal>
        <ol className="line">
          <li><Reveal><h4>AI/ML Intern, InAmigos</h4><span className="tag">Internship</span><p>Hired as an AI/ML intern at InAmigos, working on machine learning and AI projects.</p></Reveal></li>
          <li><Reveal><h4>Internshala Student Partner</h4><span className="tag">Completed, 20 December 2026</span><p>A role focused on student engagement, outreach and promotional activities. Completed on 20 December 2026.</p></Reveal></li>
          <li><Reveal><h4>Queens of Change, Data Science</h4><span className="tag">Interview process offered</span><p>Offered an interview process. This is not employment or a completed internship.</p></Reveal></li>
        </ol>
      </section>

      <section id="journey">
        <Reveal><h3>My development journey.</h3></Reveal>
        <ol className="line">{journey.map(([t, d]) => <li key={t}><Reveal><h4>{t}</h4><p>{d}</p></Reveal></li>)}</ol>
      </section>

      <section id="contact" className="contact">
        <Reveal><h3>Let’s talk.</h3><p>Open to learning opportunities and conversations about AI, data and Python.</p>
          <div className="row">
            <Btn solid href={links.email && 'mailto:' + links.email} icon={<Mail />}>Email</Btn>
            <Btn href={links.github} icon={<Github />}>GitHub</Btn>
            <Btn href={links.linkedin} icon={<Linkedin />}>LinkedIn</Btn>
          </div></Reveal>
      </section>
      <footer>© {new Date().getFullYear()} Yashik</footer>
    </main>}
  </MotionConfig>
}
createRoot(document.getElementById('root')!).render(<App />)
