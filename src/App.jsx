import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowRight, Briefcase, CalendarDays, CheckCircle2, ChevronRight, Clock3,
  Camera, FileText, Gem, Globe, Leaf, Map, Menu, Mountain, MessageCircle,
  Pickaxe, Search, Upload, Users, X,
} from 'lucide-react'
import { activities, assetPath, events, gallery, leadership, projects, resources } from './data'
import { isSupabaseConfigured, supabase } from './lib/supabase'
import './App.css'

const iconMap = { mountain: Mountain, gem: Gem, leaf: Leaf, map: Map, pickaxe: Pickaxe, briefcase: Briefcase }
const copyrightYear = '2026'
const heroImages = [
  assetPath('images/malawi-field-1.jpg'),
  assetPath('images/malawi-field-2.jpg'),
  assetPath('images/member-group-1.jpg'),
  assetPath('images/member-group-2.jpg'),
  assetPath('images/member-group-3.jpg'),
  assetPath('images/member-group-4.jpg'),
  assetPath('images/member-group-5.jpg'),
]

function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = `${title} | MUST Earth Science Society`
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description)
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', window.location.href.split(/[?#]/)[0])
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
        <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="MUST Earth Science Society home">
          <img className="brand-logo" src={assetPath('images/must-esc-logo.png')} alt="" />
          <span><strong>MESS</strong><small>MUST Earth Science Society</small></span>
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
          <div className="footer-brand"><img className="brand-logo" src={assetPath('images/must-esc-logo.png')} alt="" /><strong>MUST Earth Science Society</strong></div>
          <p>Make Your Bedrock — building Earth scientists for Malawi’s development.</p>
        </div>
        <div><h3>Explore</h3><Link to="/about">About us</Link><Link to="/activities">Activities</Link><Link to="/projects">Projects</Link><Link to="/gallery">Gallery</Link></div>
        <div><h3>Get involved</h3><Link to="/membership">Membership</Link><Link to="/events">Upcoming events</Link><Link to="/resources">Resources</Link><Link to="/contact">Contact</Link></div>
        <div><h3>Connect</h3><p>MUST, P.O. Box 5196<br />Limbe, Malawi</p><div className="social-row"><a href="#" aria-label="Website"><Globe /></a><a href="#" aria-label="Photos"><Camera /></a><a href="#" aria-label="Messages"><MessageCircle /></a></div></div>
      </div>
      <div className="container footer-bottom"><span>© {copyrightYear} MUST Earth Science Society</span><span>Malawi University of Science and Technology</span></div>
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
      <PageMeta title="Home" description="MUST Earth Science Society builds Earth scientists through geological mapping, research, teamwork and leadership." />
      <section className="hero" style={{ backgroundImage: `url("${heroImages[heroIndex]}")` }}>
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow-light">Malawi University of Science and Technology</span>
            <h1>MUST Earth Science <em>Society</em></h1>
            <p className="hero-tagline">Make Your Bedrock.</p>
            <p>We build Earth scientists through practical geological mapping, research, teamwork, leadership and innovation.</p>
            <div className="hero-actions"><Link className="button primary" to="/membership">Join Our Society <ArrowRight /></Link><Link className="button ghost" to="/activities">Explore Our Activities</Link></div>
          </div>
          <div className="hero-badge"><Mountain /><strong>Discover</strong><span>Learn • Research • Explore</span></div>
        </div>
      </section>

      <section className="welcome section">
        <div className="container welcome-grid">
          <div className="welcome-image"><img src={assetPath('images/malawi-field-1.jpg')} alt="MESS members at a Malawi geological outcrop" /><div className="image-note"><strong>Field-led learning</strong><span>At the heart of Earth Science</span></div></div>
          <div className="welcome-copy"><SectionHeading eyebrow="Welcome to MESS" title="Earth science for Malawi’s development" text="MUST Earth Science Society represents Earth Sciences students and supports their welfare, interests and learning." /><p>Field mapping, research, teamwork and connections with students, alumni and lecturers help members build practical skills and a stronger Earth Science community.</p><Link className="text-link" to="/about">Discover our constitution <ChevronRight /></Link></div>
        </div>
      </section>

      <section className="section soft-section"><div className="container"><SectionHeading eyebrow="What we do" title="Learning beyond the classroom" text="Fieldwork, research, training and mentorship turn Earth Science learning into practical skills." align="center" /><div className="card-grid activities-grid">{activities.map((item) => { const Icon = iconMap[item.icon]; return <article className="activity-card" key={item.title}><span className="icon-box"><Icon /></span><h3>{item.title}</h3><p>{item.text}</p><small>{item.category}</small></article> })}</div></div></section>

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
      <PageMeta title="About Us" description="The vision, mission, aims, membership and governance of MUST Earth Science Society." />
      <PageHero eyebrow="Who we are" title="MUST Earth Science Society" text="A student society building Earth scientists to contribute to Malawi’s development." />
      <section className="section"><div className="container"><SectionHeading eyebrow="Our identity" title="Make Your Bedrock" text="The constitution names the society MUST Earth Science Society (MESS). Its logo incorporates Mulanje Mountain, representing Malawi’s geology, and its motto is “Make Your Bedrock.”" /></div></section>
      <section className="section soft-section"><div className="container"><SectionHeading eyebrow="Our direction" title="Vision, mission & aims" /><div className="mission-grid"><article><span>01</span><h2>Our Vision</h2><p>To build Earth scientists to better Malawi’s development.</p></article><article><span>02</span><h2>Our Mission</h2><p>To nurture Earth scientists with practical skills in geological mapping and research, while fostering teamwork, leadership and innovation, and helping establish a thriving Earth Science programme in Malawi.</p></article><article><span>03</span><h2>Our Aims</h2><ul><li>Represent Earth Sciences students and promote their welfare and interests.</li><li>Share Earth Science and related technology information.</li><li>Foster research, geological skills, teamwork and leadership.</li><li>Support mentorship and exchange between students, alumni and lecturers.</li><li>Cooperate with organizations and societies with similar aims.</li></ul></article></div></div></section>
      <section className="section"><div className="container"><SectionHeading eyebrow="How MESS is governed" title="Membership & society governance" text="These summaries reflect the society constitution; the constitution takes precedence if a summary differs from its wording." /><div className="constitution-grid">
        <article><h3>Membership</h3><p>Membership is for current MUST students registered in the Earth Sciences programme (Years 1–4). Membership begins after completing the registration form and paying the fee set by Council; the constitution does not specify an amount.</p></article>
        <article><h3>The Council</h3><p>The Council includes the President, Vice President, Secretary, Vice Secretary, Financial Controller, Academic Director, Publicity Director, Project Manager, Vice Project Manager, Social Welfare Director, Activity/Sports Director and Committee Members. Its term runs for one academic year.</p></article>
        <article><h3>Eligibility & elections</h3><p>Council members are elected by secret ballot overseen by an election committee. Final-year students may not stand for Council, the President must be from a senior class, and first-year students may serve only as Committee Members (two class representatives and two other members).</p></article>
        <article><h3>Meetings & General Assembly</h3><p>Council holds regular meetings at least monthly during the academic year. The General Assembly covers Council reports, finances, the coming year’s budget and elections.</p></article>
        <article><h3>Finance & accountability</h3><p>The financial year follows the academic year. Income may come from membership fees, training, small innovative businesses and fundraising; funds support society activities. Accounts are kept using standard accounting practices and remain available to members. The President, Secretary and Financial Controller are account signatories.</p></article>
        <article><h3>Patron & society conduct</h3><p>The Patron supports and guides Council, liaises with the administration, assesses project ideas and connects MESS with organizations and schools. The Society is non-political and refrains from religious and tribal affairs. Plenary communication may be in Chichewa or English.</p></article>
        <article><h3>Reports & amendments</h3><p>Executives prepare public reports on activities and policies in their portfolios for future Councils. Amendments require a referendum initiated by a two-thirds Council resolution or a petition signed by at least half the members; proposed and existing wording must be available at polling stations, and amendments are adopted in both languages.</p></article>
      </div></div></section>
      <section className="section leadership-section"><div className="container"><SectionHeading eyebrow="2025 council roster" title="Society Committee" text="The supplied 2025 roster is shown below. The constitution also defines an Activity/Sports Director; the supplied roster did not identify an officeholder for that role." /><div className="leader-grid">{leadership.map((person) => <article className="leader-card" key={person.name}><div className="avatar">{person.name.split(' ').map((part) => part[0]).join('')}</div><h3>{person.name}</h3><strong>{person.position}</strong><p>{person.year}</p></article>)}</div></div></section>
    </>
  )
}

function PageHero({ eyebrow, title, text, image }) {
  const background = image || assetPath('images/malawi-field-2.jpg')
  return <section className="page-hero" style={{ '--hero-image': `url("${background}")` }}><div className="page-hero-overlay" /><div className="container"><span>{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div></section>
}

function Activities() {
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(activities.map((item) => item.category))]
  const visible = category === 'All' ? activities : activities.filter((item) => item.category === category)
  return <><PageMeta title="Activities" description="Explore MESS geological fieldwork, research, training and mentorship activities." /><PageHero eyebrow="Learn by doing" title="Our Activities" text="The Society promotes practical geological skills, research, training, teamwork and professional exchange." /><section className="section"><div className="container"><div className="filter-row">{categories.map((item) => <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div><div className="activity-page-grid">{visible.map((item) => { const Icon = iconMap[item.icon]; return <article className="activity-large" key={item.title}><div className="activity-icon"><Icon /></div><div><small>{item.category}</small><h2>{item.title}</h2><p>{item.text}</p></div></article> })}</div></div></section></>
}

function Events() {
  const [filter, setFilter] = useState('Upcoming')
  const visible = events.filter((event) => event.status === filter)
  return <><PageMeta title="Events" description="View upcoming and completed MUST Earth Science Society events." /><PageHero eyebrow="Society calendar" title="Events" text="Workshops, seminars, field excursions and meetings." /><section className="section"><div className="container"><div className="filter-row">{['Upcoming', 'Completed'].map((item) => <button className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div>{visible.length ? <div className="events-list">{visible.map((event) => <article className="event-list-card" key={event.id}><img src={event.image} alt="" /><div><small>{event.category} · {event.status}</small><h2>{event.title}</h2><p>{event.description}</p><div className="event-details"><span><CalendarDays /> {new Date(event.date).toLocaleDateString()}</span><span><Clock3 /> {event.time}</span><span><Map /> {event.venue}</span></div></div><button className="button dark" type="button" onClick={() => alert('Event registration can be configured in the Supabase admin dashboard.')}>Register</button></article>)}</div> : <p>No events in this category.</p>}</div></section></>
}

function Projects() {
  return <><PageMeta title="Projects" description="Explore MUST Earth Science Society research and projects." /><PageHero eyebrow="Research in action" title="Projects & Research" text="Student-led investigations that connect geology with real-world challenges." /><section className="section"><div className="container project-list-grid">{projects.map((project) => <Link className="project-card project-large" to={`/projects/${project.id}`} key={project.id}><img src={project.image} alt="" /><div><span>{project.status}</span><h2>{project.title}</h2><p>{project.summary}</p><b>View project <ArrowRight /></b></div></Link>)}</div></section></>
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
  return <><PageMeta title="Gallery" description="View photographs from MESS fieldwork, workshops and society activities." /><PageHero eyebrow="Moments with MESS" title="Photo Gallery" text="Fieldwork, study sessions, professional events and community outreach." /><section className="section"><div className="container"><div className="filter-row">{categories.map((item) => <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div><div className="gallery-grid">{visible.map((photo) => <button className="gallery-item" onClick={() => setSelected(photo)} key={photo.title}><img src={photo.image} alt={photo.title} /><span>{photo.title}<small>{photo.category}</small></span></button>)}</div></div></section>{selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}><button aria-label="Close image preview" onClick={() => setSelected(null)}><X /></button><img src={selected.image} alt={selected.title} /><p>{selected.title}</p></div>}</>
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
  return <><PageMeta title="Resources" description="Search the MESS geological resources library." /><PageHero eyebrow="Knowledge library" title="Geological Resources" text="Notes, guides and learning links for Earth Science students." /><section className="section"><div className="container"><div className="resource-toolbar"><label><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search resources" /></label><select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter resource category">{categories.map((item) => <option key={item}>{item}</option>)}</select></div><div className="resource-list">{visible.map((resource) => <article key={resource.title}><span className="resource-icon"><FileText /></span><div><small>{resource.category} · {resource.type}</small><h2>{resource.title}</h2><p>{resource.description}</p></div>{resource.url === '#' ? <button className="button outline" onClick={() => alert('This placeholder document can be uploaded through the admin dashboard.')}>View</button> : <a className="button outline" href={resource.url} target="_blank" rel="noreferrer">Open</a>}</article>)}</div></div></section></>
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
  return <><PageMeta title="Membership" description="Register for MUST Earth Science Society membership." /><PageHero eyebrow="Join MESS" title="Membership" text="Regular membership is for current MUST students enrolled in the Earth Sciences programme, Years 1–4." /><section className="section"><div className="container membership-grid"><div><SectionHeading eyebrow="Membership" title="Build your Earth Science community" /><ul className="benefit-list"><li><CheckCircle2 /> Take part in geological fieldwork and research</li><li><CheckCircle2 /> Develop mapping, teamwork and leadership skills</li><li><CheckCircle2 /> Connect with students, alumni and lecturers</li><li><CheckCircle2 /> Contribute to the Society and its activities</li></ul><h3>How membership works</h3><p>Complete the registration form and pay the membership fee set by Council. The fee is subject to change; contact the Society for the current amount and payment instructions. Submitting this online form alone does not complete membership.</p></div>{sent ? <div className="success-card"><CheckCircle2 /><h2>Registration form received</h2><p>Contact the Society for the current membership fee and payment instructions. Membership takes effect after both the form is completed and the fee is paid.</p><button className="button dark" onClick={() => setSent(false)}>Submit another form</button></div> : <form className="form-card" onSubmit={async (event) => { event.preventDefault(); const values = Object.fromEntries(new FormData(event.currentTarget)); try { await submitRecord('membership_applications', values); setSent(true); event.currentTarget.reset() } catch (err) { setError(err.message || 'Unable to submit your registration form.') } }}><h2>Membership registration form</h2>{error && <div className="form-error">{error}</div>}<div className="form-grid"><label>Full name<input name="full_name" required /></label><label>Student registration number<input name="registration_number" required /></label><label>Academic programme<input name="academic_programme" value="Earth Sciences" readOnly /></label><label>Year of study<select name="year_of_study" required><option value="">Select year</option><option>Year 1</option><option>Year 2</option><option>Year 3</option><option>Year 4</option></select></label><label>Email address<input name="email" type="email" required /></label><label>Phone number<input name="phone" type="tel" required /></label></div><label>Why do you want to join?<textarea name="reason_for_joining" required rows="4" /></label><label>Relevant interests<input name="interests" placeholder="Geological mapping, research, GIS…" /></label><button className="button dark" type="submit">Submit Registration Form <ArrowRight /></button></form>}</div></section></>
}

function Contact() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  return <><PageMeta title="Contact" description="Contact MUST Earth Science Society." /><PageHero eyebrow="Get in touch" title="Contact Us" text="Ask a question, suggest a partnership or learn about joining the Society." /><section className="section"><div className="container contact-grid"><div><SectionHeading eyebrow="Contact details" title="Let’s start a conversation" /><div className="contact-details"><p><strong>Email</strong><span>esc@must.ac.mw</span></p><p><strong>Location</strong><span>Malawi University of Science and Technology<br />P.O. Box 5196, Limbe</span></p><p><strong>Follow</strong><span>@mustearthscienceclub</span></p></div></div>{sent ? <div className="success-card"><CheckCircle2 /><h2>Message sent</h2><p>Thank you. We will respond as soon as possible.</p><button className="button dark" onClick={() => setSent(false)}>Send another message</button></div> : <form className="form-card" onSubmit={async (event) => { event.preventDefault(); const values = Object.fromEntries(new FormData(event.currentTarget)); try { await submitRecord('contact_messages', values); setSent(true); event.currentTarget.reset() } catch (err) { setError(err.message || 'Unable to send your message.') } }}><h2>Send a message</h2>{error && <div className="form-error">{error}</div>}<div className="form-grid"><label>Name<input name="name" required /></label><label>Email address<input name="email" type="email" required /></label></div><label>Subject<input name="subject" required /></label><label>Message<textarea name="message" rows="6" required /></label><button className="button dark" type="submit">Send Message <ArrowRight /></button></form>}</div></section></>
}

function Admin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  return <><PageMeta title="Admin Login" description="Secure administrator login for MUST Earth Science Society." /><section className="admin-login"><form className="form-card" onSubmit={async (event) => { event.preventDefault(); setError(''); if (!isSupabaseConfigured) { setError('Configure Supabase credentials before enabling administrator authentication.'); return } const { error: authError } = await supabase.auth.signInWithPassword({ email, password }); if (authError) setError(authError.message); else navigate('/admin/dashboard') }}><img className="brand-logo" src={assetPath('images/must-esc-logo.png')} alt="MUST Earth Science Society" /><h1>Administrator login</h1>{error && <div className="form-error">{error}</div>}<label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label><label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label><button className="button dark" type="submit">Sign in</button></form></section></>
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
  return <><PageMeta title="Admin Dashboard" description="MUST Earth Science Society administration dashboard." /><section className="dashboard"><aside><Link className="brand" to="/"><img className="brand-logo" src={assetPath('images/must-esc-logo.png')} alt="" /><strong>MESS</strong></Link><nav><a className="active" href="#overview">Overview</a><a href="#applications">Membership</a><a href="#events">Events</a><a href="#projects">Projects</a><a href="#gallery">Gallery</a><a href="#resources">Resources</a></nav><button onClick={logout}>Sign out</button></aside><main><div className="dashboard-heading"><div><span>Administration</span><h1>Website dashboard</h1></div>{!isSupabaseConfigured && <small className="setup-badge">Demo mode — Supabase not configured</small>}</div><div className="dashboard-grid" id="overview"><article><Users /><strong>{session ? 'Authenticated' : '0'}</strong><span>Applications</span></article><article><CalendarDays /><strong>{events.length}</strong><span>Events</span></article><article><Mountain /><strong>{projects.length}</strong><span>Projects</span></article><article><FileText /><strong>{resources.length}</strong><span>Resources</span></article></div><div className="dashboard-panel"><div className="heading-row"><h2>Management</h2><button className="button dark" onClick={() => alert('Supabase CRUD controls are provided in the migration and setup guide.')}><Upload /> Add content</button></div><p>Create, edit and publish society records through the Supabase-backed admin tables described in <code>supabase/migrations/001_initial.sql</code>.</p></div></main></section></>
}

function NotFound() {
  return <><PageMeta title="Page Not Found" description="The requested page could not be found." /><section className="not-found"><h1>404</h1><p>This page could not be found.</p><Link className="button dark" to="/">Return home</Link></section></>
}

export default function App() {
  return <><Header /><main><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/activities" element={<Activities />} /><Route path="/events" element={<Events />} /><Route path="/projects" element={<Projects />} /><Route path="/projects/:id" element={<ProjectDetail />} /><Route path="/gallery" element={<Gallery />} /><Route path="/resources" element={<Resources />} /><Route path="/membership" element={<Membership />} /><Route path="/contact" element={<Contact />} /><Route path="/admin" element={<Admin />} /><Route path="/admin/dashboard" element={<Dashboard />} /><Route path="*" element={<NotFound />} /></Routes></main><Footer /></>
}
