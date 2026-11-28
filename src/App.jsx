import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowRight, Briefcase, CalendarDays, CheckCircle2, ChevronRight, Clock3,
  Camera, FileText, Gem, Globe, Leaf, Map, Menu, Mountain, MessageCircle,
  Pickaxe, Search, Upload, Users, X,
} from 'lucide-react'
import { activities, events, gallery, leadership, projects, resources } from './data'
import { isSupabaseConfigured, supabase } from './lib/supabase'
import './App.css'

const iconMap = { mountain: Mountain, gem: Gem, leaf: Leaf, map: Map, pickaxe: Pickaxe, briefcase: Briefcase }
const copyrightYear = '2026'
const heroImages = [
  '/images/malawi-field-1.jpg',
  '/images/malawi-field-2.jpg',
  '/images/member-group-1.jpg',
  '/images/member-group-2.jpg',
  '/images/member-group-3.jpg',
  '/images/member-group-4.jpg',
  '/images/member-group-5.jpg',
]

function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = `${title} | MUST Earth Science Club`
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description)
  }, [title, description])
  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [
    ['/', 'Home'], ['/about', 'About'], ['/activities', 'Activities'], ['/events', 'Events'],
    ['/projects', 'Projects'], ['/gallery', 'Gallery'], ['/resources', 'Resources'],
    ['/membership', 'Membership'], ['/contact', 'Contact'],
  ]
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="MUST Earth Science Club home">
          <span className="brand-mark"><Mountain size={22} /></span>
          <span><strong>MUST ESC</strong><small>Earth Science Club</small></span>
        </Link>
        <button className="menu-button" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand"><Mountain size={24} /><strong>MUST Earth Science Club</strong></div>
          <p>Exploring the Earth, understanding our planet, shaping our future.</p>
        </div>
        <div><h3>Explore</h3><Link to="/about">About us</Link><Link to="/activities">Activities</Link><Link to="/projects">Projects</Link><Link to="/gallery">Gallery</Link></div>
        <div><h3>Get involved</h3><Link to="/membership">Membership</Link><Link to="/events">Upcoming events</Link><Link to="/resources">Resources</Link><Link to="/contact">Contact</Link></div>
        <div><h3>Connect</h3><p>MUST, P.O. Box 5196<br />Limbe, Malawi</p><div className="social-row"><a href="#" aria-label="Website"><Globe /></a><a href="#" aria-label="Photos"><Camera /></a><a href="#" aria-label="Messages"><MessageCircle /></a></div></div>
      </div>
      <div className="container footer-bottom"><span>© {copyrightYear} MUST Earth Science Club</span><span>Malawi University of Science and Technology</span></div>
    </footer>
  )
}

function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  return <div className={`section-heading ${align === 'center' ? 'center' : ''}`}><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function Home() {
  const [heroIndex, setHeroIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroImages.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <>
      <PageMeta title="Home" description="MUST Earth Science Club connects students with geology, fieldwork, research and professional opportunities." />
      <section className="hero" style={{ backgroundImage: `url("${heroImages[heroIndex]}")` }}>
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow-light">Malawi University of Science and Technology</span>
            <h1>MUST Earth Science <em>Club</em></h1>
            <p className="hero-tagline">Exploring the Earth, Understanding Our Planet, Shaping Our Future.</p>
            <p>We bring students together to discover geology, protect the environment and prepare for careers in Earth Science.</p>
            <div className="hero-actions"><Link className="button primary" to="/membership">Join Our Society <ArrowRight /></Link><Link className="button ghost" to="/activities">Explore Our Activities</Link></div>
          </div>
          <div className="hero-badge"><Mountain /><strong>Discover</strong><span>Learn • Research • Explore</span></div>
        </div>
      </section>

      <section className="welcome section">
        <div className="container welcome-grid">
          <div className="welcome-image"><img src="/images/malawi-field-1.jpg" alt="MUST ESC members at a Malawi geological outcrop" /><div className="image-note"><strong>Field-led learning</strong><span>At the heart of Earth Science</span></div></div>
          <div className="welcome-copy"><SectionHeading eyebrow="Welcome to MUST ESC" title="A community for curious minds" text="MUST ESC is a student society for learners passionate about geology, mineral resources, environmental sustainability and geoscientific research." /><p>Through fieldwork, laboratory activities, workshops and professional events, members build practical knowledge and lifelong connections.</p><Link className="text-link" to="/about">Discover our story <ChevronRight /></Link></div>
        </div>
      </section>

      <section className="section soft-section"><div className="container"><SectionHeading eyebrow="What we do" title="Learning beyond the classroom" text="A broad range of experiences connects theory with the natural world." align="center" /><div className="card-grid activities-grid">{activities.map((item) => { const Icon = iconMap[item.icon]; return <article className="activity-card" key={item.title}><span className="icon-box"><Icon /></span><h3>{item.title}</h3><p>{item.text}</p><small>{item.category}</small></article> })}</div></div></section>

      <section className="section"><div className="container"><div className="heading-row"><SectionHeading eyebrow="Club calendar" title="Upcoming events" /><Link className="text-link" to="/events">View all events <ChevronRight /></Link></div><div className="event-grid">{events.slice(0, 2).map((event) => <Link className="event-card" to="/events" key={event.id}><img src={event.image} alt="" /><div className="event-date"><strong>{new Date(event.date).getDate()}</strong><span>{new Date(event.date).toLocaleString('en', { month: 'short' })}</span></div><div className="event-card-body"><small>{event.category}</small><h3>{event.title}</h3><p><Clock3 /> {event.time} · {event.venue}</p></div></Link>)}</div></div></section>

      <section className="section soft-section"><div className="container"><div className="heading-row"><SectionHeading eyebrow="Our work" title="Featured projects" /><Link className="text-link" to="/projects">Explore projects <ChevronRight /></Link></div><div className="project-grid">{projects.map((project) => <Link className="project-card" to={`/projects/${project.id}`} key={project.id}><img src={project.image} alt="" /><div><span>{project.status}</span><h3>{project.title}</h3><p>{project.summary}</p></div></Link>)}</div></div></section>

      <section className="section gallery-preview"><div className="container"><SectionHeading eyebrow="From the field" title="Life with MUST ESC" align="center" /><div className="gallery-grid preview-grid">{gallery.slice(0, 4).map((photo) => <figure key={photo.title}><img src={photo.image} alt={photo.title} /><figcaption>{photo.category}</figcaption></figure>)}</div><Link className="button dark" to="/gallery">View gallery</Link></div></section>

      <section className="membership-banner"><div className="container membership-banner-inner"><div><span>Become a member</span><h2>Shape your Earth Science journey</h2><p>Join a community of future geoscientists, researchers and industry leaders.</p></div><Link className="button light" to="/membership">Apply for Membership <ArrowRight /></Link></div></section>
    </>
  )
}

function About() {
  return (
    <>
      <PageMeta title="About Us" description="Learn about the mission, vision and role of MUST Earth Science Club." />
      <PageHero eyebrow="Who we are" title="About MUST ESC" text="A student-led platform for Earth Science learning, leadership and community." />
      <section className="section"><div className="container two-column"><div><SectionHeading eyebrow="Our story" title="Advancing Earth Science at MUST" /><p>The MUST Earth Science Club brings together students with a shared interest in geology and related disciplines. It complements academic study with practical engagement, peer learning and professional exposure.</p><p>Actual historical details can be replaced here with verified club records, key milestones and significant contributions.</p></div><aside className="stat-panel"><div><strong>8+</strong><span>Club activity areas</span></div><div><strong>1</strong><span>Connected Earth Science community</span></div><div><strong>Future</strong><span>Driven student leadership</span></div></aside></div></section>
      <section className="section soft-section"><div className="container mission-grid"><article><span>01</span><h2>Our Vision</h2><p>To become a leading student community advancing Earth Science knowledge, environmental responsibility and professional readiness.</p></article><article><span>02</span><h2>Our Mission</h2><p>To provide learning experiences that develop technical skills, scientific curiosity and meaningful community engagement.</p></article><article><span>03</span><h2>Our Objectives</h2><ul><li>Support fieldwork and research.</li><li>Build geological and geospatial skills.</li><li>Promote sustainable resource use.</li><li>Connect students with professionals.</li></ul></article></div></section>
      <section className="section"><div className="container"><SectionHeading eyebrow="Core values" title="What guides us" align="center" /><div className="values-grid">{['Scientific curiosity','Integrity','Collaboration','Environmental stewardship','Professional growth'].map((value, index) => <article key={value}><span>0{index + 1}</span><h3>{value}</h3></article>)}</div></div></section>
      <section className="section leadership-section"><div className="container"><SectionHeading eyebrow="Leadership" title="Executive Committee" text="Student leaders coordinating the club’s activities and partnerships." /><div className="leader-grid">{leadership.map((person) => <article className="leader-card" key={person.name}><div className="avatar">{person.initials}</div><h3>{person.name}</h3><strong>{person.position}</strong><p>{person.bio}</p></article>)}</div></div></section>
    </>
  )
}

function PageHero({ eyebrow, title, text, image }) {
  return <section className="page-hero" style={image ? { '--hero-image': `url(${image})` } : undefined}><div className="page-hero-overlay" /><div className="container"><span>{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div></section>
}

function Activities() {
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(activities.map((item) => item.category))]
  const visible = category === 'All' ? activities : activities.filter((item) => item.category === category)
  return <><PageMeta title="Activities" description="Explore MUST ESC activities, fieldwork, workshops and professional development." /><PageHero eyebrow="Learn by doing" title="Our Activities" text="From the field to the laboratory, every activity builds practical Earth Science knowledge." /><section className="section"><div className="container"><div className="filter-row">{categories.map((item) => <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div><div className="activity-page-grid">{visible.map((item) => { const Icon = iconMap[item.icon]; return <article className="activity-large" key={item.title}><div className="activity-icon"><Icon /></div><div><small>{item.category} · {item.date}</small><h2>{item.title}</h2><p>{item.text}</p></div></article> })}</div></div></section></>
}

function Events() {
  const [filter, setFilter] = useState('Upcoming')
  const visible = events.filter((event) => event.status === filter)
  return <><PageMeta title="Events" description="View upcoming and completed MUST Earth Science Club events." /><PageHero eyebrow="Club calendar" title="Events" text="Workshops, seminars, field excursions and meetings." /><section className="section"><div className="container"><div className="filter-row">{['Upcoming', 'Completed'].map((item) => <button className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div>{visible.length ? <div className="events-list">{visible.map((event) => <article className="event-list-card" key={event.id}><img src={event.image} alt="" /><div><small>{event.category} · {event.status}</small><h2>{event.title}</h2><p>{event.description}</p><div className="event-details"><span><CalendarDays /> {new Date(event.date).toLocaleDateString()}</span><span><Clock3 /> {event.time}</span><span><Map /> {event.venue}</span></div></div><button className="button dark" type="button" onClick={() => alert('Event registration can be configured in the Supabase admin dashboard.')}>Register</button></article>)}</div> : <p>No events in this category.</p>}</div></section></>
}

function Projects() {
  return <><PageMeta title="Projects" description="Explore MUST ESC research and community projects." /><PageHero eyebrow="Research in action" title="Projects & Research" text="Student-led investigations that connect geology with real-world challenges." /><section className="section"><div className="container project-list-grid">{projects.map((project) => <Link className="project-card project-large" to={`/projects/${project.id}`} key={project.id}><img src={project.image} alt="" /><div><span>{project.status}</span><h2>{project.title}</h2><p>{project.summary}</p><b>View project <ArrowRight /></b></div></Link>)}</div></section></>
}

function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((item) => item.id === id)
  if (!project) return <NotFound />
  return <><PageMeta title={project.title} description={project.summary} /><PageHero eyebrow="Project" title={project.title} text={project.summary} /><section className="section"><div className="container detail-layout"><img src={project.image} alt={project.title} /><div><span className="status-pill">{project.status}</span><h2>Project overview</h2><p>{project.description}</p><h3>Objectives</h3><ul><li>Collect and analyse relevant field or spatial data.</li><li>Collaborate responsibly with students and local stakeholders.</li><li>Communicate findings through reports and presentations.</li></ul><h3>Contributors</h3><p>{project.contributors.join(', ')}</p></div></div></section></>
}

function Gallery() {
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)
  const categories = ['All', ...new Set(gallery.map((item) => item.category))]
  const visible = category === 'All' ? gallery : gallery.filter((item) => item.category === category)
  return <><PageMeta title="Gallery" description="View photographs from MUST ESC fieldwork, workshops and club activities." /><PageHero eyebrow="Moments from the club" title="Photo Gallery" text="Fieldwork, study sessions, professional events and community outreach." /><section className="section"><div className="container"><div className="filter-row">{categories.map((item) => <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div><div className="gallery-grid">{visible.map((photo) => <button className="gallery-item" onClick={() => setSelected(photo)} key={photo.title}><img src={photo.image} alt={photo.title} /><span>{photo.title}<small>{photo.category}</small></span></button>)}</div></div></section>{selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}><button aria-label="Close image preview" onClick={() => setSelected(null)}><X /></button><img src={selected.image} alt={selected.title} /><p>{selected.title}</p></div>}</>
}

function Resources() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(resources.map((item) => item.category))]
  const visible = useMemo(
    () => resources.filter((item) =>
      (category === 'All' || item.category === category) &&
      `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase())),
    [query, category],
  )
  return <><PageMeta title="Resources" description="Search the MUST ESC geological resources library." /><PageHero eyebrow="Knowledge library" title="Geological Resources" text="Notes, guides and learning links for Earth Science students." /><section className="section"><div className="container"><div className="resource-toolbar"><label><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search resources" /></label><select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter resource category">{categories.map((item) => <option key={item}>{item}</option>)}</select></div><div className="resource-list">{visible.map((resource) => <article key={resource.title}><span className="resource-icon"><FileText /></span><div><small>{resource.category} · {resource.type}</small><h2>{resource.title}</h2><p>{resource.description}</p></div>{resource.url === '#' ? <button className="button outline" onClick={() => alert('This placeholder document can be uploaded through the admin dashboard.')}>View</button> : <a className="button outline" href={resource.url} target="_blank" rel="noreferrer">Open</a>}</article>)}</div></div></section></>
}

function saveLocal(type, values) {
  const key = `mustesc_${type}`
  const existing = JSON.parse(localStorage.getItem(key) || '[]')
  localStorage.setItem(key, JSON.stringify([{ ...values, id: crypto.randomUUID(), status: 'pending', created_at: new Date().toISOString() }, ...existing]))
}

async function submitRecord(table, values) {
  if (supabase) {
    const { error } = await supabase.from(table).insert(values)
    if (error) throw error
  } else {
    saveLocal(table, values)
  }
}

function Membership() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  return <><PageMeta title="Membership" description="Apply to become a member of MUST Earth Science Club." /><PageHero eyebrow="Join MUST ESC" title="Membership" text="Membership is open to students interested in Earth Science and professional growth." /><section className="section"><div className="container membership-grid"><div><SectionHeading eyebrow="Why join" title="Grow with a passionate community" /><ul className="benefit-list"><li><CheckCircle2 /> Access to field trips and laboratory activities</li><li><CheckCircle2 /> Workshops in GIS, mapping and geoscientific tools</li><li><CheckCircle2 /> Research and presentation opportunities</li><li><CheckCircle2 /> Networking with students and industry professionals</li></ul><h3>Who can join?</h3><p>MUST students from any academic programme are welcome if they have an interest in Earth Science.</p></div>{sent ? <div className="success-card"><CheckCircle2 /><h2>Application received</h2><p>Thank you for applying. The club will review your information and contact you.</p><button className="button dark" onClick={() => setSent(false)}>Submit another application</button></div> : <form className="form-card" onSubmit={async (event) => { event.preventDefault(); const values = Object.fromEntries(new FormData(event.currentTarget)); try { await submitRecord('membership_applications', values); setSent(true); event.currentTarget.reset() } catch (err) { setError(err.message || 'Unable to submit your application.') } }}><h2>Membership application</h2>{error && <div className="form-error">{error}</div>}<div className="form-grid"><label>Full name<input name="full_name" required /></label><label>Student registration number<input name="registration_number" required /></label><label>Academic programme<input name="academic_programme" required /></label><label>Year of study<select name="year_of_study" required><option value="">Select year</option><option>Year 1</option><option>Year 2</option><option>Year 3</option><option>Year 4</option><option>Postgraduate</option></select></label><label>Email address<input name="email" type="email" required /></label><label>Phone number<input name="phone" type="tel" required /></label></div><label>Why do you want to join?<textarea name="reason_for_joining" required rows="4" /></label><label>Relevant interests<input name="interests" placeholder="Geology, GIS, mining, environmental science…" /></label><button className="button dark" type="submit">Submit Application <ArrowRight /></button></form>}</div></section></>
}

function Contact() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  return <><PageMeta title="Contact" description="Contact MUST Earth Science Club." /><PageHero eyebrow="Get in touch" title="Contact Us" text="Ask a question, suggest a partnership or learn about joining the club." /><section className="section"><div className="container contact-grid"><div><SectionHeading eyebrow="Contact details" title="Let’s start a conversation" /><div className="contact-details"><p><strong>Email</strong><span>esc@must.ac.mw</span></p><p><strong>Location</strong><span>Malawi University of Science and Technology<br />P.O. Box 5196, Limbe</span></p><p><strong>Follow</strong><span>@mustearthscienceclub</span></p></div></div>{sent ? <div className="success-card"><CheckCircle2 /><h2>Message sent</h2><p>Thank you. We will respond as soon as possible.</p><button className="button dark" onClick={() => setSent(false)}>Send another message</button></div> : <form className="form-card" onSubmit={async (event) => { event.preventDefault(); const values = Object.fromEntries(new FormData(event.currentTarget)); try { await submitRecord('contact_messages', values); setSent(true); event.currentTarget.reset() } catch (err) { setError(err.message || 'Unable to send your message.') } }}><h2>Send a message</h2>{error && <div className="form-error">{error}</div>}<div className="form-grid"><label>Name<input name="name" required /></label><label>Email address<input name="email" type="email" required /></label></div><label>Subject<input name="subject" required /></label><label>Message<textarea name="message" rows="6" required /></label><button className="button dark" type="submit">Send Message <ArrowRight /></button></form>}</div></section></>
}

function Admin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  return <><PageMeta title="Admin Login" description="Secure administrator login for MUST Earth Science Club." /><section className="admin-login"><form className="form-card" onSubmit={async (event) => { event.preventDefault(); setError(''); if (!isSupabaseConfigured) { setError('Configure Supabase credentials before enabling administrator authentication.'); return } const { error: authError } = await supabase.auth.signInWithPassword({ email, password }); if (authError) setError(authError.message); else navigate('/admin/dashboard') }}><span className="brand-mark"><Mountain /></span><h1>Administrator login</h1>{error && <div className="form-error">{error}</div>}<label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label><label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label><button className="button dark" type="submit">Sign in</button></form></section></>
}

function Dashboard() {
  const [session, setSession] = useState(null)
  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
  }, [])
  async function logout() {
    if (supabase) await supabase.auth.signOut()
  }
  return <><PageMeta title="Admin Dashboard" description="MUST ESC administration dashboard." /><section className="dashboard"><aside><Link className="brand" to="/"><span className="brand-mark"><Mountain /></span><strong>MUST ESC</strong></Link><nav><a className="active" href="#overview">Overview</a><a href="#applications">Membership</a><a href="#events">Events</a><a href="#projects">Projects</a><a href="#gallery">Gallery</a><a href="#resources">Resources</a></nav><button onClick={logout}>Sign out</button></aside><main><div className="dashboard-heading"><div><span>Administration</span><h1>Website dashboard</h1></div>{!isSupabaseConfigured && <small className="setup-badge">Demo mode — Supabase not configured</small>}</div><div className="dashboard-grid" id="overview"><article><Users /><strong>{session ? 'Authenticated' : '0'}</strong><span>Applications</span></article><article><CalendarDays /><strong>{events.length}</strong><span>Events</span></article><article><Mountain /><strong>{projects.length}</strong><span>Projects</span></article><article><FileText /><strong>{resources.length}</strong><span>Resources</span></article></div><div className="dashboard-panel"><div className="heading-row"><h2>Management</h2><button className="button dark" onClick={() => alert('Supabase CRUD controls are provided in the migration and setup guide.')}><Upload /> Add content</button></div><p>Create, edit and publish club records through the Supabase-backed admin tables described in <code>supabase/migrations/001_initial.sql</code>.</p></div></main></section></>
}

function NotFound() {
  return <><PageMeta title="Page Not Found" description="The requested page could not be found." /><section className="not-found"><h1>404</h1><p>This page could not be found.</p><Link className="button dark" to="/">Return home</Link></section></>
}

export default function App() {
  return <><Header /><main><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/activities" element={<Activities />} /><Route path="/events" element={<Events />} /><Route path="/projects" element={<Projects />} /><Route path="/projects/:id" element={<ProjectDetail />} /><Route path="/gallery" element={<Gallery />} /><Route path="/resources" element={<Resources />} /><Route path="/membership" element={<Membership />} /><Route path="/contact" element={<Contact />} /><Route path="/admin" element={<Admin />} /><Route path="/admin/dashboard" element={<Dashboard />} /><Route path="*" element={<NotFound />} /></Routes></main><Footer /></>
}
