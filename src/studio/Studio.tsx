import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../useReveal';
import { LINKEDIN } from '../data';
import data from '../videos.json';

type Channel = (typeof data)[number];
type Film = Channel['videos'][number] & { channel: Channel };

const worlds = data.filter((c) => c.videos.length);
const films: Film[] = worlds
  .flatMap((c) => c.videos.map((v) => ({ ...v, channel: c })))
  .sort((a, b) => b.published.localeCompare(a.published));
const soon = data.filter((c) => !c.videos.length);
const totalViews = data.reduce((n, c) => n + c.totalViews, 0);
const totalFilms = data.reduce((n, c) => n + c.totalVideos, 0);

const compact = (n: number) => new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
const date = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/oardefault.jpg`;

/** The newest films of one channel, repeated if it has fewer than asked for. */
const reelOf = (slug: string, count = 3) => {
  const own = films.filter((f) => f.channel.slug === slug);
  return own.length ? Array.from({ length: count }, (_, i) => own[i % own.length]) : films.slice(0, count);
};
const has = (slug: string) => worlds.some((c) => c.slug === slug);
const still = (slug: string, i = 0) => (reelOf(has(slug) ? slug : worlds[0].slug, i + 1)[i]).id;

// YouTube answers a missing vertical still with a tiny grey picture, so swap in the standard one
const Still = ({ id, eager }: { id: string; eager?: boolean }) => {
  const check = (img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth <= 120 && !img.src.includes('hqdefault')) img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  };
  return <img ref={check} src={thumb(id)} alt="" loading={eager ? 'eager' : 'lazy'} width="405" height="720"
    onLoad={(e) => check(e.currentTarget)} onError={(e) => check(e.currentTarget)} />;
};

const menu = [
  ['#films', 'Films'],
  ['#worlds', 'Our worlds'],
  ['#studio', 'The studio'],
  ['#process', 'How we make them'],
  ['#work', 'Work with us'],
];

const tiles = [
  { href: '#worlds', title: ['Worlds worth', 'exploring'], label: 'What we make', id: still('coolgeopoliticsguy', 1) },
  { href: '#process', title: ['Built in code,', 'rendered in 3D'], label: 'How we make them', id: still('stubbornlittlefort', 0) },
  { href: '#work', title: ['Made for', 'classrooms'], label: 'Work with us', id: still('upscprepindia', 2) },
];

const process = [
  ['Story', 'Every film starts with one clear question. Scripts are written and checked with AI assistance.'],
  ['World', 'Maps, models, characters and camera moves are built from code, so a change is a re-render.'],
  ['Voice', 'AI voice narration in English or Hindi, timed to the action on screen.'],
  ['Finish', 'Captions, titles and a final vertical cut, ready for phones and classrooms.'],
];

const offers = [
  ['Chapter map films', 'Packs of 60 to 90 second films for textbooks, opened from a QR code on the page, in English and Hindi.'],
  ['Explainers for NGOs', 'Short map and 3D explainers for heritage, climate and education programmes.'],
  ['Scene packs', 'Animated maps and 3D scenes for creators and EdTech teams to use in their own lessons.'],
];

const Mark = () => (
  <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
    <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="2.5" />
    <ellipse cx="20" cy="20" rx="7.5" ry="17" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M16 13.5v13L28 20z" fill="var(--accent)" />
  </svg>
);

const Wordmark = () => (
  <span className="s-word"><Mark /><span><b>Scranton</b> Animation Lab</span></span>
);

function Hero({ open }: { open: (f: Film) => void }) {
  const [at, setAt] = useState(0);
  const [held, hold] = useState(false);
  const step = (n: number) => setAt((i) => (i + n + worlds.length) % worlds.length);

  useEffect(() => {
    if (held || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => step(1), 6500);
    return () => clearTimeout(timer);
  }, [at, held]);

  return (
    <section className="s-hero" aria-roledescription="carousel" aria-label="Featured worlds"
      onMouseEnter={() => hold(true)} onMouseLeave={() => hold(false)} onFocus={() => hold(true)} onBlur={() => hold(false)}>
      <h1 className="s-sr">Scranton Animation Lab: animated map and 3D films</h1>
      {worlds.map((c, i) => (
        <div key={c.slug} className={i === at ? 's-slide is-on' : 's-slide'} aria-hidden={i !== at}>
          {reelOf(c.slug).map((f, k) => (
            <button key={k} tabIndex={i === at ? 0 : -1} onClick={() => open(f)} aria-label={`Play: ${f.title}`}>
              <Still id={f.id} eager={i === 0} />
            </button>
          ))}
          <div className="s-slide__title">
            <h2>{c.subject}</h2>
            <p>{c.name}</p>
          </div>
        </div>
      ))}
      <button className="s-arrow s-arrow--prev" onClick={() => step(-1)} aria-label="Previous">‹</button>
      <button className="s-arrow s-arrow--next" onClick={() => step(1)} aria-label="Next">›</button>
      <div className="s-dots">
        {worlds.map((c, i) => <button key={c.slug} aria-label={c.subject} aria-current={i === at} onClick={() => setAt(i)} />)}
      </div>
    </section>
  );
}

function Films({ open }: { open: (f: Film) => void }) {
  const [filter, setFilter] = useState('all');
  const [count, setCount] = useState(12);
  const all = filter === 'all' ? films : films.filter((f) => f.channel.slug === filter);
  const pick = (slug: string) => { setFilter(slug); setCount(12); };

  return (
    <section className="s-films" id="films">
      <div className="s-wrap">
        <p className="s-label">The films</p>
        <h2>Newest from the lab</h2>
        <div className="s-chips" role="group" aria-label="Filter by subject">
          <button aria-pressed={filter === 'all'} onClick={() => pick('all')}>All</button>
          {worlds.map((c) => <button key={c.slug} aria-pressed={filter === c.slug} onClick={() => pick(c.slug)}>{c.subject}</button>)}
        </div>
        <ul className="s-grid">
          {all.slice(0, count).map((f) => (
            <li key={f.id}>
              <button onClick={() => open(f)} aria-label={`Play: ${f.title}`}>
                <Still id={f.id} />
                <span className="s-play" aria-hidden="true">▶</span>
              </button>
              <h3>{f.title}</h3>
              <p>{f.channel.subject} · {date(f.published)}</p>
            </li>
          ))}
        </ul>
        {count < all.length && <button className="s-btn" onClick={() => setCount(count + 12)}>Show more films</button>}
      </div>
    </section>
  );
}

export default function Studio() {
  useReveal();
  const [nav, setNav] = useState(false);
  const [film, setFilm] = useState<Film | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => { if (film) dialog.current?.showModal(); }, [film]);
  useEffect(() => {
    if (!nav) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setNav(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [nav]);

  const featured = films[0];

  return (
    <>
      <header className="s-bar">
        <button className="s-menu" aria-expanded={nav} aria-controls="s-nav" aria-label={nav ? 'Close menu' : 'Open menu'} onClick={() => setNav(!nav)}>
          {nav ? '✕' : <><i /><i /><i /></>}
        </button>
        <a href="#top" aria-label="Scranton Animation Lab, top of page"><Wordmark /></a>
        <a className="s-bar__cta" href="/#book">Book a call</a>
      </header>

      <nav id="s-nav" className={nav ? 's-nav is-open' : 's-nav'} aria-label="Primary">
        {menu.map(([href, label]) => <a key={href} href={href} onClick={() => setNav(false)}>{label}</a>)}
        <a href="/contact.html">Contact</a>
        <a className="s-nav__small" href="/">Pritam Laskar, main site ↗</a>
      </nav>

      <main id="top">
        <Hero open={setFilm} />

        <div className="s-trio">
          {tiles.map((t) => (
            <a key={t.label} href={t.href} className="s-tile">
              <Still id={t.id} />
              <span className="s-tile__text">
                <b>{t.title.map((line) => <span key={line}>{line}</span>)}</b>
                <small>{t.label}</small>
              </span>
            </a>
          ))}
        </div>

        <section className="s-statement" id="studio">
          <div className="s-wrap" data-reveal>
            <h2>Telling true stories with maps, models and motion</h2>
            <p>Scranton Animation Lab is the animation studio of Pritam Laskar, working from Bangkok and Bengaluru. It makes short films about geography, history, engineering and exam preparation, so viewers can see where something happened and how something works.</p>
            <dl>
              <div><dt>Films published</dt><dd>{totalFilms}</dd></div>
              <div><dt>Views on YouTube</dt><dd>{compact(totalViews)}</dd></div>
              <div><dt>Channels</dt><dd>{data.length}</dd></div>
              <div><dt>Languages</dt><dd>2</dd></div>
            </dl>
          </div>
        </section>

        <section className="s-premiere" aria-label="Latest film">
          <div className="s-premiere__bg" aria-hidden="true"><Still id={featured.id} /></div>
          <button onClick={() => setFilm(featured)} aria-label={`Play: ${featured.title}`}>
            <Still id={featured.id} />
            <span className="s-play" aria-hidden="true">▶</span>
          </button>
          <div>
            <p className="s-label">Latest film</p>
            <h2>{featured.title}</h2>
            <p>{featured.channel.name} · {date(featured.published)}</p>
          </div>
        </section>

        <Films open={setFilm} />

        <section id="worlds" aria-label="Our worlds">
          <div className="s-trio s-trio--worlds">
            {worlds.map((c) => (
              <a key={c.slug} href={c.url} target="_blank" rel="noopener" className="s-tile">
                <Still id={still(c.slug)} />
                <span className="s-tile__text">
                  <b><span>{c.subject}</span></b>
                  <small>{c.name}</small>
                  <em>{c.line}</em>
                </span>
              </a>
            ))}
          </div>
          {soon.length > 0 && <p className="s-soon">In production: {soon.map((c) => `${c.name} (${c.subject.toLowerCase()})`).join(' and ')}</p>}
        </section>

        <section className="s-process" id="process">
          <div className="s-wrap">
            <p className="s-label">How we make them</p>
            <h2>From question to film</h2>
            <ol>
              {process.map(([title, text], i) => (
                <li key={title} data-reveal><span>{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="s-work" id="work">
          <div className="s-wrap">
            <p className="s-label">Work with us</p>
            <h2>For publishers, EdTech teams and NGOs</h2>
            <ul>
              {offers.map(([title, text]) => <li key={title} data-reveal><h3>{title}</h3><p>{text}</p></li>)}
            </ul>
            <p>You receive the final MP4, a clean master without captions or watermark, and map stills. The films shown here are original productions from our own channels, not client commissions.</p>
            <div className="s-actions">
              <a className="s-btn s-btn--solid" href="/#book">Book a free 15 minute call</a>
              <a className="s-btn" href="/contact.html">Ask about a project</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="s-foot">
        <div className="s-wrap">
          <Wordmark />
          <ul aria-label="Channels">
            {data.map((c) => <li key={c.slug}><a href={c.url} target="_blank" rel="noopener">{c.name}</a></li>)}
          </ul>
          <div className="s-foot__base">
            <span>© {new Date().getFullYear()} Pritam Laskar</span>
            <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
            <a href="/pricing.html">Pricing</a>
            <a href="/terms.html">Terms</a>
            <a href="/privacy-policy.html">Privacy</a>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>

      {film && (
        <dialog ref={dialog} className="s-player" aria-label={film.title} onClose={() => setFilm(null)} onClick={(e) => e.target === dialog.current && setFilm(null)}>
          <button onClick={() => setFilm(null)} aria-label="Close player">✕</button>
          <iframe title={film.title} src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0&playsinline=1`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        </dialog>
      )}
    </>
  );
}
