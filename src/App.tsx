import { useEffect, useMemo, useRef, useState } from 'react'
import Lenis from 'lenis'
import InteriorPages, { type Page } from './InteriorPages'
import MorePages, { articles } from './MorePages'
import { ArrowDown, ArrowRight, Bookmark, Check, ChevronDown, ChevronRight, CirclePlay, Clock3, Crown, LockKeyhole, Menu, Play, Search, SlidersHorizontal, Sparkles, Volume2, X } from 'lucide-react'
import './index.css'
import './interior.css'
import './more.css'
import VelvetShader from './VelvetShader'
import Counter from './Counter'
import HoverPreview from './HoverPreview'
import { categoryReels } from './reels'
import { roster } from './roster'

type Film = { id: number; title: string; creator: string; image: string; duration: string; views: string; category: string; tag?: string; tone: string; description: string }

const img = (id: number, w = 900, h = 650) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`

const films: Film[] = [
  { id: 1, title: 'The Space Between Us', creator: 'Luna & Kai', image: img(34959075), duration: '18:42', views: '248k', category: 'Couples', tag: 'EDITOR’S PICK', tone: 'Warm, intimate', description: 'A slow-burning story about the electricity of being close, and the beauty of taking your time.' },
  { id: 2, title: 'After the Last Light', creator: 'Sienna Rose', image: img(29979915), duration: '22:15', views: '186k', category: 'Solo', tag: 'NEW', tone: 'Sultry, cinematic', description: 'An atmospheric portrait of confidence, mystery, and moments that belong to the night.' },
  { id: 3, title: 'A Little Closer', creator: 'Mila & Theo', image: img(6800204), duration: '15:36', views: '312k', category: 'Romance', tone: 'Soft, romantic', description: 'A tender visual love letter to chemistry and the little moments that say everything.' },
  { id: 4, title: 'Blue Hour', creator: 'Aria Vale', image: img(29090771), duration: '19:08', views: '94k', category: 'Cinematic', tag: 'EXCLUSIVE', tone: 'Dreamy, electric', description: 'Where the city fades into blue, the night is just beginning.' },
  { id: 5, title: 'Velvet Nights', creator: 'Nia Bloom', image: img(7277907), duration: '24:18', views: '172k', category: 'Solo', tone: 'Bold, expressive', description: 'A striking, intimate portrait told through color, light, and self-expression.' },
  { id: 6, title: 'Slow Motion', creator: 'Eva & Jules', image: img(8090451), duration: '17:04', views: '125k', category: 'Couples', tone: 'Playful, intimate', description: 'One room, one song, and a feeling you never want to end.' },
  { id: 7, title: 'In Your Eyes', creator: 'Zara Moon', image: img(11320134), duration: '21:11', views: '89k', category: 'Cinematic', tone: 'Magnetic, moody', description: 'A cinematic encounter with the mystery and magic of after dark.' },
  { id: 8, title: 'The Other Side of Midnight', creator: 'Noah & Elle', image: img(40027567), duration: '16:29', views: '203k', category: 'Romance', tone: 'Sensual, artistic', description: 'Two silhouettes, one unforgettable night, and all the things left unsaid.' },
  { id: 9, title: 'The Art of Staying', creator: 'Sienna Rose', image: img(19615564), duration: '20:06', views: '141k', category: 'Solo', tag: 'NEW', tone: 'Golden, contemplative', description: 'A warm, unhurried portrait of taking up space and savoring every second.' },
  { id: 10, title: 'Electric Blue', creator: 'Aria Vale', image: img(6835959), duration: '23:40', views: '117k', category: 'Cinematic', tone: 'Electric, expressive', description: 'Neon-lit moments drift into an unexpected journey through the night.' },
  { id: 11, title: 'A Different Light', creator: 'Nia Bloom', image: img(23193176), duration: '14:52', views: '98k', category: 'Solo', tone: 'Confident, colorful', description: 'A playful study in contrasts, bold color, and being entirely yourself.' },
  { id: 12, title: 'Midnight Color', creator: 'Zara Moon', image: img(29793240), duration: '19:27', views: '134k', category: 'Cinematic', tone: 'Vibrant, magnetic', description: 'An expressive after-hours portrait that finds beauty in every shade.' },
  { id: 13, title: 'Almost Morning', creator: 'Luna & Kai', image: img(34959063), duration: '21:35', views: '176k', category: 'Couples', tone: 'Quiet, intimate', description: 'The last few hours before sunrise belong to the two of them.' },
  { id: 14, title: 'Anywhere With You', creator: 'Mila & Theo', image: img(27700168), duration: '18:14', views: '221k', category: 'Romance', tone: 'Tender, dreamy', description: 'An evening by the water turns into a memory they will hold onto.' },
  { id: 15, title: 'Private Universe', creator: 'Sienna Rose', image: img(17801362), duration: '26:03', views: '104k', category: 'Solo', tag: 'EXCLUSIVE', tone: 'Reflective, alluring', description: 'A quiet space for discovery, seen through a different kind of lens.' },
  { id: 16, title: 'Where Shadows Meet', creator: 'Aria Vale', image: img(6648497), duration: '17:58', views: '153k', category: 'Cinematic', tone: 'Atmospheric, luminous', description: 'Two figures and a wash of light become a story all their own.' },
]


const categories = ['All', 'For You', 'Romance', 'Cinematic', 'Solo', 'Couples']

function Logo({ onClick }: { onClick: () => void }) { return <button className="logo" onClick={onClick} aria-label="Velvet home"><span className="logo-mark">✳</span><span>velvet<span className="logo-dot">.</span></span></button> }

function App() {
  const [page, setPage] = useState<Page>(() => { const route = window.location.hash.replace('#/', ''); return (['films', 'creators', 'list', 'premium', 'about', 'journal', 'help'].includes(route) ? route : 'home') as Page })
  const [showBackToTop, setShowBackToTop] = useState(false)
  const progressBarRef = useRef<HTMLDivElement | null>(null)
  const backVisibleRef = useRef(false)
  const lenisRef = useRef<Lenis | null>(null)
  const [category, setCategory] = useState('All')
  const [browseMood, setBrowseMood] = useState('All films')
  const [search, setSearch] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [sort, setSort] = useState('Trending')
  const [sortOpen, setSortOpen] = useState(false)
  const [saved, setSaved] = useState<number[]>(() => { try { return JSON.parse(localStorage.getItem('velvet-saved') || '[]') } catch { return [] } })
  const [savedOnly, setSavedOnly] = useState(false)
  const [selectedFilm, setSelectedFilm] = useState<Film | null>(null)
  const [pendingFilm, setPendingFilm] = useState<Film | null>(null)
  const [ageConfirmed, setAgeConfirmed] = useState(() => localStorage.getItem('velvet-age') === 'yes')
  const [modal, setModal] = useState<'age' | 'signin' | 'premium' | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterJoined, setNewsletterJoined] = useState(false)
  const [signedIn, setSignedIn] = useState(() => localStorage.getItem('velvet-email') || '')
  const [formMessage, setFormMessage] = useState('')
  const [plan, setPlan] = useState('Monthly')

  useEffect(() => {
    const handleHash = () => { const route = window.location.hash.replace('#/', ''); setPage((['films', 'creators', 'list', 'premium', 'about', 'journal', 'help'].includes(route) ? route : 'home') as Page); if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0) }
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])
  useEffect(() => {
    const updateProgress = (progress: number) => {
      const value = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0))
      if (progressBarRef.current) progressBarRef.current.style.transform = `scaleX(${value})`
      const visible = value > 0.13
      if (visible !== backVisibleRef.current) { backVisibleRef.current = visible; setShowBackToTop(visible) }
    }
    const parallax = () => {
      const y = Math.min(window.scrollY, 760)
      const root = document.documentElement
      root.style.setProperty('--hero-y', `${(y * 0.16).toFixed(1)}px`)
      root.style.setProperty('--hero-copy-y', `${(y * -0.05).toFixed(1)}px`)
    }
    const resetParallax = () => {
      document.documentElement.style.removeProperty('--hero-y')
      document.documentElement.style.removeProperty('--hero-copy-y')
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const onScroll = () => { updateProgress(window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)); parallax() }
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll()
      return () => { window.removeEventListener('scroll', onScroll); resetParallax() }
    }
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.88, touchMultiplier: 1.15 })
    lenisRef.current = lenis
    lenis.on('scroll', (event: { progress: number }) => { updateProgress(event.progress); parallax() })
    parallax()
    let frame = 0
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf) }
    frame = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(frame); lenis.destroy(); lenisRef.current = null; resetParallax() }
  }, [])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) } }), { threshold: 0.07, rootMargin: '0px 0px 45px 0px' })
    const timer = window.setTimeout(() => {
      const items = document.querySelectorAll('.reveal, .film-card, .editorial-section, .creators-section, .membership-section')
      items.forEach(item => { item.classList.add('will-reveal'); observer.observe(item) })
    }, 40)
    return () => { window.clearTimeout(timer); observer.disconnect() }
  }, [page, showAll, category, savedOnly, search])
  useEffect(() => { localStorage.setItem('velvet-saved', JSON.stringify(saved)) }, [saved])
  useEffect(() => {
    const isOpen = Boolean(selectedFilm || modal)
    document.body.style.overflow = isOpen ? 'hidden' : ''
    if (isOpen) lenisRef.current?.stop(); else lenisRef.current?.start()
    return () => { document.body.style.overflow = ''; lenisRef.current?.start() }
  }, [selectedFilm, modal])
  useEffect(() => { document.title = `${page === 'home' ? 'Discover' : page.charAt(0).toUpperCase() + page.slice(1)} — velvet. | Theme 01` }, [page])
  useEffect(() => {
    if (!selectedFilm && !modal) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') { setSelectedFilm(null); setModal(null); setPendingFilm(null) } }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedFilm, modal])

  const shownFilms = useMemo(() => {
    let list = films.filter(f => (category === 'All' || category === 'For You' || f.category === category) && (!savedOnly || saved.includes(f.id)) && (`${f.title} ${f.creator} ${f.category} ${f.tone}`.toLowerCase().includes(search.toLowerCase())))
    if (category === 'For You') {
      const favoriteCategories = saved.map(id => films.find(f => f.id === id)?.category).filter(Boolean)
      list = [...list].sort((a, b) => (favoriteCategories.includes(b.category) ? 1 : 0) - (favoriteCategories.includes(a.category) ? 1 : 0) || ([1, 2, 4, 3, 7, 5, 6, 8].indexOf(a.id) + 1 || 99) - ([1, 2, 4, 3, 7, 5, 6, 8].indexOf(b.id) + 1 || 99))
    }
    if (sort === 'Most viewed') list = [...list].sort((a, b) => parseInt(b.views) - parseInt(a.views))
    if (sort === 'Newest') list = [...list].reverse()
    return showAll || search || savedOnly || category !== 'All' ? list : list.slice(0, 4)
  }, [category, search, savedOnly, saved, sort, showAll])

  const toggleSave = (id: number) => setSaved(prev => prev.includes(id) ? prev.filter(v => v !== id) : [...prev, id])
  const openFilm = (film: Film) => { if (!ageConfirmed) { setPendingFilm(film); setModal('age') } else setSelectedFilm(film) }
  const navigate = (next: Page) => { setMobileOpen(false); setSearchOpen(false); setPage(next); window.location.hash = next === 'home' ? '/' : `/${next}`; if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0) }
  const goTo = (id: string) => { setMobileOpen(false); if (page !== 'home') { navigate('home'); setTimeout(() => { const target = document.getElementById(id); if (target) lenisRef.current ? lenisRef.current.scrollTo(target, { offset: -20 }) : target.scrollIntoView({ behavior: 'auto' }) }, 90) } else { const target = document.getElementById(id); if (target) lenisRef.current ? lenisRef.current.scrollTo(target, { offset: -20 }) : target.scrollIntoView({ behavior: 'auto' }) } }
  const chooseNav = (nav: string) => { if (nav === 'Discover') navigate('home'); if (nav === 'Films') { setSearch(''); setBrowseMood('All films'); navigate('films') } if (nav === 'Creators') navigate('creators'); if (nav === 'Journal') navigate('journal'); if (nav === 'My List') navigate('list') }
  const chooseCreator = (name: string) => { setBrowseMood('All films'); setSearch(name); navigate('films') }
  const browseCategory = (mood: string) => { setSearch(''); setBrowseMood(mood); navigate('films') }
  const confirmAge = () => { localStorage.setItem('velvet-age', 'yes'); setAgeConfirmed(true); setModal(null); if (pendingFilm) { setSelectedFilm(pendingFilm); setPendingFilm(null) } }
  const signIn = (e: React.FormEvent) => { e.preventDefault(); if (!email.includes('@')) { setFormMessage('Please enter a valid email address.'); return } localStorage.setItem('velvet-email', email); setSignedIn(email); setFormMessage('You’re in. Welcome to velvet.'); setTimeout(() => { setModal(null); setFormMessage('') }, 1000) }

  return <div className="site-shell">
    <div className="scroll-progress" ref={progressBarRef} aria-hidden="true" />
    <div className="top-strip"><span className="top-strip-inner"><span className="tiny-star">✳</span> YOUR AFTER-DARK DESTINATION <span className="strip-divider">/</span> MADE FOR ADULTS 18+ <span className="tiny-star">✳</span></span></div>
    <header className="header">
      <div className="header-inner">
        <Logo onClick={() => navigate('home')} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {['Discover', 'Films', 'Creators', 'Journal', 'My List'].map((item) => <button key={item} className={((item === 'Discover' && page === 'home') || (item === 'Films' && page === 'films') || (item === 'Creators' && page === 'creators') || (item === 'Journal' && page === 'journal') || (item === 'My List' && page === 'list') ? 'nav-active ' : '') + 'nav-link'} onClick={() => chooseNav(item)}>{item}{item === 'My List' && saved.length > 0 && <span className="nav-count">{saved.length}</span>}</button>)}
        </nav>
        <div className="header-actions">
          <div className={'search-control ' + (searchOpen ? 'search-open' : '')}>
            <Search size={19} strokeWidth={1.8} onClick={() => setSearchOpen(true)} />
            <input aria-label="Search films" placeholder="Search films, creators..." value={search} onFocus={() => setSearchOpen(true)} onChange={e => { setSearch(e.target.value); if (e.target.value && page !== 'films') { navigate('films'); setSearchOpen(true) } }} onKeyDown={e => { if (e.key === 'Escape') { setSearchOpen(false); (e.target as HTMLInputElement).blur() } }} />
            {search && <button aria-label="Clear search" onClick={() => setSearch('')}><X size={15} /></button>}
          </div>
          <button className="sign-in" onClick={() => { setFormMessage(''); setModal('signin') }}>{signedIn ? 'My account' : 'Sign in'}</button>
          <button className="premium-button" onClick={() => navigate('premium')}><Crown size={15} fill="currentColor" strokeWidth={1.8} /> Go Premium</button>
          <button className="mobile-menu-button" aria-label="Open menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
      {mobileOpen && <div className="mobile-nav">{['Discover', 'Films', 'Creators', 'Journal', 'My List'].map(item => <button key={item} onClick={() => chooseNav(item)}>{item}<ChevronRight size={17} /></button>)}<button onClick={() => { navigate('premium') }}>Go Premium <Crown size={17} /></button></div>}
    </header>

    {page === 'home' ? <main className="page-enter">
      <section className="hero-section" aria-label="Featured film">
        <div className="hero-photo" />
        <div className="hero-vignette" />
        <VelvetShader className="hero-shader" tone="ember" speed={0.55} />
        <div className="hero-content wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> THE HOME OF BETTER NIGHTS</div>
            <h1><span className="hero-line">Stay a little</span><br /><em><span className="hero-line hero-line--2">longer.</span></em></h1>
            <p className="hero-description">Thoughtfully curated films for the curious. Beautiful stories, real chemistry, and everything that happens after dark.</p>
            <div className="hero-buttons"><button className="primary-cta" onClick={() => goTo('films')}><Play size={17} fill="currentColor" /> Explore films <ArrowRight size={17} /></button><button className="text-cta" onClick={() => navigate('about')}>The velvet story <ArrowRight size={17} /></button></div>
            <div className="hero-social"><span className="avatar-stack"><img src={img(29979915, 90, 90)} alt="" /><img src={img(29090771, 90, 90)} alt="" /><img src={img(7277907, 90, 90)} alt="" /></span><span><strong>For your kind of curious.</strong><br />A new way to explore, made for you.</span></div>
          </div>
          <div className="hero-feature" onClick={() => openFilm(films[1])} role="button" tabIndex={0} onKeyDown={e => { if (e.key === 'Enter') openFilm(films[1]) }}><span className="feature-play"><Play size={18} fill="currentColor" /></span><span><small>FEATURED TONIGHT</small><strong>After the Last Light</strong></span><ArrowRight size={18} className="feature-arrow" /></div>
        </div>
        <div className="hero-side-text">DISCOVER WHAT MOVES YOU <span>—</span> VOL. 01</div>
      </section>

      <section className="discovery-bar wrap"><div><span className="live-indicator" /> Curated for the curious</div><div className="discovery-center">A DIFFERENT KIND OF AFTER DARK</div><button onClick={() => goTo('films')}>Scroll to explore <ArrowDown size={15} /></button></section>
      <div className="home-marquee" aria-hidden="true"><div className="home-marquee-track">{[0, 1].map(rep => ['A LITTLE MORE BEAUTIFUL AFTER DARK', 'CURATED AFTER-HOURS CINEMA', 'FOR YOUR KIND OF CURIOUS', 'ORIGINAL FILMS · ORIGINAL VOICES'].map((word, i) => <span className="home-marquee-item" key={`${rep}-${i}`}>{word}<i>✳</i></span>))}</div></div>
      <div className="press-strip wrap reveal" aria-label="Concept press mentions"><span className="press-label">CONCEPT PRESS / AS SEEN IN</span><div className="press-names"><span className="press-name press-name--serif">Nocturne</span><span className="press-name press-name--caps">THE MIDNIGHT POST</span><span className="press-name press-name--italic">frame&amp;co</span><span className="press-name press-name--wide">AFTERGLOW</span><span className="press-name press-name--serif">Late Edition</span></div></div>
      <div className="laurels wrap reveal" aria-label="Concept accolades">{[['BEST EXPERIENCE DESIGN', 'DESIGN CONCEPT AWARD · 2026'], ['EDITOR’S CHOICE', 'NOCTURNE MAG · CONCEPT'], ['TOP AFTER-DARK DESTINATION', 'THE MIDNIGHT POST · CONCEPT']].map(([t, s]) => <div className="laurel" key={t}><svg className="laurel-branch" viewBox="0 0 32 64" fill="none" aria-hidden="true"><path d="M27 5C13 17 9 38 19 59" stroke="currentColor" strokeWidth="1.6"/><ellipse cx="21" cy="14" rx="6" ry="2.8" transform="rotate(-40 21 14)" fill="currentColor"/><ellipse cx="16.5" cy="25" rx="6.4" ry="2.8" transform="rotate(-58 16.5 25)" fill="currentColor"/><ellipse cx="14.5" cy="36" rx="6.4" ry="2.8" transform="rotate(-74 14.5 36)" fill="currentColor"/><ellipse cx="15.5" cy="47" rx="6" ry="2.7" transform="rotate(-92 15.5 47)" fill="currentColor"/><ellipse cx="19" cy="56" rx="5.4" ry="2.5" transform="rotate(-112 19 56)" fill="currentColor"/></svg><div><strong>{t}</strong><span>{s}</span></div><svg className="laurel-branch laurel-branch--r" viewBox="0 0 32 64" fill="none" aria-hidden="true"><path d="M27 5C13 17 9 38 19 59" stroke="currentColor" strokeWidth="1.6"/><ellipse cx="21" cy="14" rx="6" ry="2.8" transform="rotate(-40 21 14)" fill="currentColor"/><ellipse cx="16.5" cy="25" rx="6.4" ry="2.8" transform="rotate(-58 16.5 25)" fill="currentColor"/><ellipse cx="14.5" cy="36" rx="6.4" ry="2.8" transform="rotate(-74 14.5 36)" fill="currentColor"/><ellipse cx="15.5" cy="47" rx="6" ry="2.7" transform="rotate(-92 15.5 47)" fill="currentColor"/><ellipse cx="19" cy="56" rx="5.4" ry="2.5" transform="rotate(-112 19 56)" fill="currentColor"/></svg></div>)}<span className="laurels-note">CONCEPT ACCOLADES · ILLUSTRATIVE · NOT REAL AWARDS</span></div>

      <section className="film-section wrap" id="films">
        <div className="section-kicker"><span className="asterisk">✳</span> THE COLLECTION <span className="section-index">/ 001</span></div>
        <div className="section-heading-row"><div><h2>{savedOnly ? <>Your saved <em>films.</em></> : <>Find your <em>feeling.</em></>}</h2><p>{savedOnly ? 'Your favorites, all in one place.' : 'An invitation to explore. Whatever you’re in the mood for.'}</p></div><button className="view-all" onClick={() => { setShowAll(!showAll); setSavedOnly(false) }}>{showAll ? 'Show less' : 'Explore all films'} <ArrowRight size={18} /></button></div>
        <div className="filters-row"><div className="category-list">{categories.map(cat => <button key={cat} className={'category-pill ' + (category === cat ? 'active' : '')} onClick={() => { setCategory(cat); setSavedOnly(false) }}>{cat === 'For You' && <Sparkles size={14} />}{cat}</button>)}</div><div className="sort-box"><span className="sort-label"><SlidersHorizontal size={16} /> Sort by</span><button onClick={() => setSortOpen(!sortOpen)}>{sort}<ChevronDown size={15} /></button>{sortOpen && <div className="sort-menu">{['Trending', 'Most viewed', 'Newest'].map(option => <button key={option} onClick={() => { setSort(option); setSortOpen(false) }}>{option}{sort === option && <Check size={14} />}</button>)}</div>}</div></div>
        {shownFilms.length ? <div className="film-grid">{shownFilms.map((film, index) => <article className="film-card" key={film.id}>
          <div className="film-image" onClick={() => openFilm(film)} role="button" tabIndex={0} onKeyDown={e => { if (e.key === 'Enter') openFilm(film) }}><HoverPreview src={film.image} video={categoryReels[film.category]} alt={`${film.title} film preview`} eager={index <= 3} /><span className="image-shade" />{film.tag && <span className={'film-tag ' + (film.tag === 'NEW' ? 'new-tag' : '')}>{film.tag}</span>}<button className={'save-button ' + (saved.includes(film.id) ? 'is-saved' : '')} aria-label={saved.includes(film.id) ? 'Remove from list' : 'Save to list'} onClick={e => { e.stopPropagation(); toggleSave(film.id) }}><Bookmark size={18} fill={saved.includes(film.id) ? 'currentColor' : 'none'} /></button><span className="card-play"><Play size={19} fill="currentColor" /></span><span className="film-duration">{film.duration}</span></div>
          <div className="film-info"><div><button className="film-title" onClick={() => openFilm(film)}>{film.title}</button><div className="film-creator">{film.creator} <span>·</span> {film.category}</div></div><span className="film-views">{film.views} views</span></div>
        </article>)}</div> : <div className="empty-state"><Bookmark size={28} /><h3>{savedOnly ? 'Your list is waiting.' : 'No films found.'}</h3><p>{savedOnly ? 'Save films you love and find them here anytime.' : 'Try another search or a different category.'}</p><button onClick={() => { setSavedOnly(false); setSearch(''); setCategory('All') }}>Explore films <ArrowRight size={16} /></button></div>}
        {!showAll && !search && !savedOnly && category === 'All' && <button className="mobile-view-all" onClick={() => setShowAll(true)}>Explore all films <ArrowRight size={17} /></button>}
      </section>

      <section className="mood-section wrap" aria-label="Browse by mood">
        <div className="section-kicker"><span className="asterisk">✳</span> FOLLOW THE FEELING <span className="section-index">/ 002</span></div>
        <div className="section-heading-row"><div><h2>Where will the night <em>take you?</em></h2><p>A mood for every moment. Pick yours and see where it leads.</p></div><button className="view-all" onClick={() => browseCategory('All films')}>Browse every mood <ArrowRight size={18} /></button></div>
        <div className="home-mood-grid">
          {[{ title: 'Slow & romantic', mood: 'Romance', count: '03 FILMS', image: img(6800204, 800, 650), note: 'For the moments that linger.' }, { title: 'Made for midnight', mood: 'Cinematic', count: '05 FILMS', image: img(6835959, 800, 650), note: 'A little mystery looks good on you.' }, { title: 'Just for you', mood: 'Solo', count: '05 FILMS', image: img(19615564, 800, 650), note: 'Your time, your way.' }].map(item => <button className="home-mood-card reveal" key={item.title} onClick={() => browseCategory(item.mood)}><img src={item.image} alt="" loading="lazy" /><span className="mood-shade" /><span className="mood-count">{item.count}</span><span className="mood-info"><small>{item.note}</small><strong>{item.title}</strong></span><span className="mood-arrow"><ArrowRight size={19} /></span></button>)}
        </div>
      </section>

      <section className="editorial-section wrap" id="about"><div className="editorial-image"><img src={img(16245818, 1100, 900)} alt="Artful fashion portrait in warm red light" /><span className="editorial-image-text">VELVET <span>ISSUE NO. 01</span></span></div><div className="editorial-copy"><div className="section-kicker"><span className="asterisk">✳</span> NOT JUST ANOTHER PLATFORM</div><h2>A little more<br /><em>meaningful.</em></h2><p>We believe desire deserves better. More beauty. More intention. More room to explore what feels good to you.</p><p>Velvet is a thoughtfully curated space for grown-ups who want something worth staying up for.</p><button className="outline-cta" onClick={() => navigate('about')}>Our story <ArrowRight size={18} /></button><span className="editorial-decoration">V.</span></div></section>

      <section className="creators-section wrap" id="creators"><div className="section-kicker"><span className="asterisk">✳</span> THE PEOPLE BEHIND THE MAGIC <span className="section-index">/ 002</span></div><div className="section-heading-row"><div><h2>Meet the <em>collective.</em></h2><p>Ten world-class voices. One standard: it has to move you.</p></div><button className="view-all" onClick={() => navigate('creators')}>Meet all creators <ArrowRight size={18} /></button></div><div className="creator-grid">{roster.map(creator => <button className="creator-card" key={creator.name} onClick={() => creator.films ? chooseCreator(creator.name) : navigate('creators')}><img src={creator.image} alt={creator.name} loading="lazy" /><span className="creator-shade" /><span className="creator-meta"><span className="creator-count">{creator.films ?? creator.city.toUpperCase()}</span><strong>{creator.name}</strong><small>{creator.role}</small><em className="creator-cred">{creator.credential}</em></span><span className="creator-arrow"><ArrowRight size={19} /></span></button>)}</div></section>

      <section className="spotlight wrap reveal" aria-label="Creator spotlight"><div className="spotlight-image"><img src={`${import.meta.env.BASE_URL}creators/p02.jpg`} alt="Kenji Watanabe, cinematographer" loading="lazy" /><span>CREATOR SPOTLIGHT / 003</span></div><div className="spotlight-copy"><div className="section-kicker"><span className="asterisk">✳</span> IN FOCUS</div><h2>The eye of <em>Kenji Watanabe.</em></h2><p className="spotlight-cred">Two-time Aperture Prize laureate · Tokyo</p><p className="spotlight-bio">Kenji is a magician with a single source. Whether it is a kitchen bulb or a Tokyo skyline, he finds the frame where light becomes character — and he waits, patiently, for the moment the room agrees with him. Directors book him for his patience; editors love him for his coverage.</p><blockquote className="spotlight-quote">“Light is not what you see. It is what you choose to leave in the dark.”<cite>— KENJI WATANABE · CONCEPT PROFILE</cite></blockquote><div className="spotlight-tags"><span>Natural light</span><span>Anamorphic</span><span>City symphonies</span></div><button className="outline-cta" onClick={() => navigate('creators')}>Meet the collective <ArrowRight size={18} /></button></div></section>

      <section className="journal-teaser wrap reveal"><div className="journal-teaser-image"><img src={img(34215537, 1100, 750)} alt="Filmmakers working with a camera on set" loading="lazy" /><span>THE VELVET JOURNAL / 006</span></div><div className="journal-teaser-copy"><div className="section-kicker"><span className="asterisk">✳</span> STORIES BEHIND THE FEELING</div><h2>There's more to the <em>story.</em></h2><p>Notes on light, atmosphere, curiosity, and the art of a night well spent. Go a little deeper with the velvet journal.</p><div className="teaser-notes">{articles.slice(0, 4).map(a => <button key={a.slug} onClick={() => navigate('journal')}><span>{a.date}</span><strong>{a.title}</strong><ArrowRight size={14} /></button>)}</div><button className="outline-cta" onClick={() => navigate('journal')}>Read the journal <ArrowRight size={18} /></button></div></section>

<section className="fullbleed reveal" aria-label="Editorial interlude">
        <img src={`${import.meta.env.BASE_URL}fullbleed-silk.jpg`} alt="Silhouette by a window above the city at night" loading="lazy" />
        <span className="fullbleed-shade" />
        <div className="fullbleed-copy">
          <div className="section-kicker"><span className="asterisk">✳</span> A NOTE ON ATMOSPHERE</div>
          <blockquote>“The best stories happen<br /><em>after the lights go down.”</em></blockquote>
          <span>THE VELVET EDITORS · CONCEPT SERIES</span>
        </div>
      </section>
            <section className="listening-section wrap reveal" aria-labelledby="listening-heading"><div><div className="section-kicker"><span className="asterisk">✳</span> THE LISTENING ROOM</div><h2 id="listening-heading">Stay for the <em>sound.</em></h2><p>A soundtrack for slowing down. Listen to a real audio sample while you explore.</p><small>Sample: SoundHelix Song 1 · streamed from SoundHelix</small></div><div className="listening-player"><span>01 / AUDIO SAMPLE</span><strong>SoundHelix Song 1</strong><p>Electronic · Sample track</p><audio controls preload="none" src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3">Your browser does not support audio playback.</audio><a href="https://www.soundhelix.com/" target="_blank" rel="noreferrer">About SoundHelix ↗</a></div></section>
      <section className="stats-band wrap reveal" aria-label="Concept figures">
        <div className="section-kicker"><span className="asterisk">✳</span> VELVET BY THE NUMBERS <span className="section-index">/ CONCEPT FIGURES</span></div>
        <div className="stats-grid">
          <div className="stat"><strong><Counter to={128} /></strong><span>films in rotation</span></div>
          <div className="stat"><strong><Counter to={46} /></strong><span>independent creators</span></div>
          <div className="stat"><strong><Counter to={12400} suffix="+" compact /></strong><span>members, concept</span></div>
          <div className="stat"><strong><Counter to={92} suffix="%" /></strong><span>return after dark</span></div>
        </div>
      </section>
      <section className="testimonials wrap" aria-label="Illustrative testimonials">
        <div className="section-kicker"><span className="asterisk">✳</span> MEMBERS / WORD OF MOUTH</div>
        <div className="testimonials-grid reveal">
          <figure className="testimonial"><blockquote>“Velvet is the only place that feels designed for how I actually watch — slowly, late, and with the lights down.”</blockquote><figcaption><span className="t-avatar">ML</span><div><strong>Mara L.</strong><small>Member · concept</small></div></figcaption></figure>
          <figure className="testimonial"><blockquote>“The curation is unreal. Nothing loud, nothing rushed — just beautiful films I didn’t know I needed.”</blockquote><figcaption><span className="t-avatar">JK</span><div><strong>Jules K.</strong><small>Member · concept</small></div></figcaption></figure>
          <figure className="testimonial"><blockquote>“I came for one film and stayed for the whole mood. The journal alone is worth the visit.”</blockquote><figcaption><span className="t-avatar">AR</span><div><strong>Ana R.</strong><small>Member · concept</small></div></figcaption></figure>
        </div>
        <p className="testimonials-note">ILLUSTRATIVE TESTIMONIALS · FICTIONAL MEMBERS · WRITTEN FOR THIS DESIGN PROTOTYPE</p>
      </section>
      <section className="membership-section wrap"><VelvetShader className="membership-shader" tone="ember" speed={0.4} /><div className="membership-glow" /><div className="membership-content"><div className="section-kicker"><Crown size={15} fill="currentColor" /> THE VELVET EXPERIENCE</div><h2>Good things happen<br /><em>after dark.</em></h2><p>More of what moves you. Unlimited access to exclusive films, your favorite creators, and a world made just for you.</p><button className="primary-cta" onClick={() => setModal('premium')}>Enter velvet premium <ArrowRight size={18} /></button></div><div className="membership-perks"><div><span>01</span><p>Unlimited films</p></div><div><span>02</span><p>Exclusive originals</p></div><div><span>03</span><p>Ad-free always</p></div><div><span>04</span><p>Made for you</p></div></div></section>
    </main> : page === 'journal' || page === 'help' ? <MorePages page={page} navigate={navigate} /> : <InteriorPages page={page} initialGenre={browseMood} films={films} saved={saved} toggleSave={toggleSave} openFilm={openFilm} navigate={navigate} chooseCreator={chooseCreator} openPremium={() => setModal('premium')} search={search} setSearch={setSearch} />}
    <button className={'back-to-top ' + (showBackToTop ? 'show' : '')} onClick={() => lenisRef.current ? lenisRef.current.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'auto' })} aria-label="Back to top"><ArrowRight size={18} /></button>
    <footer className="footer"><div className="wrap footer-main"><div className="footer-brand"><Logo onClick={() => navigate('home')} /><p>For your kind of curious.<br />A little more beautiful after dark.</p></div><div className="footer-links"><div><strong>EXPLORE</strong><button onClick={() => navigate('films')}>Films</button><button onClick={() => navigate('creators')}>Creators</button><button onClick={() => navigate('journal')}>Journal</button><button onClick={() => navigate('premium')}>Premium</button></div><div><strong>MORE</strong><button onClick={() => setModal('age')}>Adults only</button><button onClick={() => setModal('signin')}>Your account</button><button onClick={() => navigate('about')}>About velvet</button><button onClick={() => navigate('help')}>Help center</button></div></div><div className="footer-newsletter"><strong>STAY IN THE KNOW</strong><p>A little something good in your inbox.</p><form onSubmit={e => { e.preventDefault(); if (newsletterEmail.includes('@')) setNewsletterJoined(true) }}><input type="email" placeholder="Your email address" value={newsletterEmail} onChange={e => { setNewsletterEmail(e.target.value); setNewsletterJoined(false) }} aria-label="Newsletter email address" required /><button aria-label="Subscribe"><ArrowRight size={19} /></button></form>{newsletterJoined && <span className="newsletter-confirm"><Check size={13} /> Added to the demo list. No email will be sent.</span>}</div></div><div className="footer-giant" aria-hidden="true"><span>velvet<i>.</i></span></div>
    <div className="wrap footer-bottom"><span>© 2026 VELVET. ALL RIGHTS RESERVED.</span><span>MADE FOR ADULTS 18+ &nbsp; · &nbsp; EXPLORE RESPONSIBLY</span><span>THEME 01 / VELVET ✳</span></div></footer>

    {selectedFilm && <div className="modal-backdrop" onMouseDown={() => setSelectedFilm(null)}><div className="film-modal" onMouseDown={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={selectedFilm.title}><button className="modal-close" onClick={() => setSelectedFilm(null)} aria-label="Close"><X size={20} /></button><div className="modal-video"><video key={selectedFilm.id} controls autoPlay playsInline preload="metadata" poster={selectedFilm.image} src={categoryReels[selectedFilm.category]} /><span className="preview-label">{selectedFilm.category.toUpperCase()} MOOD REEL</span></div><div className="film-modal-body"><div className="section-kicker"><span className="asterisk">✳</span> SAMPLE FILM <span className="modal-dot">·</span> {selectedFilm.category.toUpperCase()}</div><h2>{selectedFilm.title}</h2><p>{selectedFilm.description}</p><div className="modal-meta"><span><Clock3 size={15} /> {selectedFilm.duration}</span><span><CirclePlay size={15} /> {selectedFilm.views} views</span><span><Volume2 size={15} /> Sample footage</span></div><p className="reel-disclaimer">Illustrative stock footage for this mood — not footage from the titled sample film.</p><div className="modal-bottom"><span>Featuring <strong>{selectedFilm.creator}</strong></span><button onClick={() => toggleSave(selectedFilm.id)}><Bookmark size={17} fill={saved.includes(selectedFilm.id) ? 'currentColor' : 'none'} /> {saved.includes(selectedFilm.id) ? 'Saved to my list' : 'Save to my list'}</button></div></div></div></div>}
    {modal === 'age' && <div className="modal-backdrop" onMouseDown={() => { setModal(null); setPendingFilm(null) }}><div className="small-modal age-modal" role="dialog" aria-modal="true" aria-label="Age confirmation" onMouseDown={e => e.stopPropagation()}><button className="modal-close" onClick={() => { setModal(null); setPendingFilm(null) }} aria-label="Close"><X size={20} /></button><span className="modal-symbol">✳</span><div className="section-kicker">BEFORE WE BEGIN</div><h2>A space for <em>grown-ups.</em></h2><p>Velvet is intended for adults only. By entering, you confirm that you are at least 18 years old or the age of majority where you live.</p><button className="primary-cta modal-primary" onClick={confirmAge}>I am 18 or older <ArrowRight size={18} /></button><button className="modal-secondary" onClick={() => { setModal(null); setPendingFilm(null) }}>I am under 18</button></div></div>}
    {modal === 'signin' && <div className="modal-backdrop" onMouseDown={() => setModal(null)}><div className="small-modal" role="dialog" aria-modal="true" aria-label="Sign in" onMouseDown={e => e.stopPropagation()}><button className="modal-close" onClick={() => setModal(null)} aria-label="Close"><X size={20} /></button><span className="modal-symbol">✳</span><div className="section-kicker">YOUR CORNER OF VELVET</div><h2>{signedIn ? 'Welcome <em>back.</em>' : 'Come on <em>in.</em>'}</h2><p>{signedIn ? `Signed in as ${signedIn}. Your saved films are waiting for you.` : 'Sign in to keep your favorites close and discover more of what moves you.'}</p>{signedIn ? <button className="primary-cta modal-primary" onClick={() => { setModal(null); navigate('list') }}>View my list <ArrowRight size={18} /></button> : <form className="sign-form" onSubmit={signIn}><label htmlFor="email">EMAIL ADDRESS</label><input id="email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required /><button className="primary-cta modal-primary">Continue with email <ArrowRight size={18} /></button></form>}{formMessage && <p className="form-message">{formMessage}</p>}<div className="modal-footnote"><LockKeyhole size={13} /> Your space stays yours. No passwords needed.</div>{signedIn && <button className="modal-secondary" onClick={() => { localStorage.removeItem('velvet-email'); setSignedIn(''); setEmail('') }}>Sign out</button>}</div></div>}
    {modal === 'premium' && <div className="modal-backdrop" onMouseDown={() => setModal(null)}><div className="small-modal premium-modal" role="dialog" aria-modal="true" aria-label="Premium membership" onMouseDown={e => e.stopPropagation()}><button className="modal-close" onClick={() => setModal(null)} aria-label="Close"><X size={20} /></button><span className="premium-icon"><Crown size={23} fill="currentColor" /></span><div className="section-kicker">WELCOME TO THE GOOD STUFF</div><h2>Make the night <em>yours.</em></h2><p>Everything you love, with nothing in the way.</p><div className="plan-toggle"><button className={plan === 'Monthly' ? 'selected' : ''} onClick={() => setPlan('Monthly')}>Monthly</button><button className={plan === 'Yearly' ? 'selected' : ''} onClick={() => setPlan('Yearly')}>Yearly <span>SAVE 25%</span></button></div><div className="plan-price"><strong>{plan === 'Monthly' ? '$9.99' : '$89.99'}</strong><span> / {plan === 'Monthly' ? 'month' : 'year'}</span></div><div className="plan-features"><div><Check size={16} /> Unlimited access to every film</div><div><Check size={16} /> Exclusive velvet originals</div><div><Check size={16} /> An ad-free, uninterrupted experience</div></div><button className="primary-cta modal-primary" onClick={() => { setModal('signin'); setFormMessage('Create your account to continue with Premium.') }}>Get started <ArrowRight size={18} /></button><div className="premium-note">A demo experience. No payment is collected.</div></div></div>}
  </div>
}

export default App
