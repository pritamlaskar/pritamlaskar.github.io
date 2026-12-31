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
const totalViews = data.reduce((n, c) => n + c.totalViews, 0);
const totalFilms = data.reduce((n, c) => n + c.totalVideos, 0);

const compact = (n: number) => new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
const date = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/oardefault.jpg`;

// cover art per channel, in the order the worlds are shown
const art: [string, string][] = [
  ['geographyfromscranton', 'land'],
  ['coolgeopoliticsguy', 'geo'],
  ['theeasterntheatre', 'history'],
  ['lineofcollapse', 'medieval'],
  ['stubbornlittlefort', 'eng'],
  ['upscprepindia', 'world'],
  ['mathematicsfromscranton', 'math'],
];
const places = art.flatMap(([slug, img]) => data.filter((c) => c.slug === slug).map((c) => ({ c, img })));

// YouTube answers a missing vertical still with a tiny grey picture, so swap in the standard one
const Still = ({ id, eager }: { id: string; eager?: boolean }) => {
  const check = (img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth <= 120 && !img.src.includes('hqdefault')) img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  };
  return <img ref={check} src={thumb(id)} alt="" loading={eager ? 'eager' : 'lazy'} width="405" height="720"
    onLoad={(e) => check(e.currentTarget)} onError={(e) => check(e.currentTarget)} />;
};

const menu = [
  ['#worlds', 'Subjects'],
  ['#films', 'Videos'],
  ['#process', 'Process'],
  ['#work', 'For Education Providers'],
];

const process = [
  ['Story', 'Every film starts with one clear question. Scripts are written and checked with AI assistance.'],
  ['World', 'Maps, models, characters and camera moves are built from code, so a change is a re-render.'],
  ['Voice', 'AI voice narration in English or Hindi, timed to the action on screen.'],
  ['Finish', 'Captions, titles and a final vertical cut, ready for phones and classrooms.'],
];

const offers = [
  ['Curriculum map videos', 'Chapter-wise animated map videos of 60 to 90 seconds for geography and history lessons, in English and Hindi.'],
  ['Textbook QR code videos', 'Short explainer videos that open from a QR code on the textbook page.'],
  ['Classroom explainers', 'Animated maps and 3D scenes for teachers, EdTech courses and NGO education programmes.'],
];

// the first "a" of Scranton is drawn as a peak with a play button
const Peak = () => (
  <svg className="s-logo__a" viewBox="0 0 112 100" aria-hidden="true">
    <path d="M56 9L103 92H9Z" fill="var(--gold)" stroke="var(--gold)" strokeWidth="14" strokeLinejoin="round" />
    <path d="M46 50L75 66L46 82Z" fill="var(--sea)" stroke="var(--sea)" strokeWidth="6" strokeLinejoin="round" />
  </svg>
);

const Wordmark = () => (
  <span className="s-logo" role="img" aria-label="Scranton Animation Lab">
    <span aria-hidden="true">Scr<Peak />nton</span>
    <small aria-hidden="true">Animation Lab</small>
  </span>
);

const Art = ({ name, small, eager }: { name: string; small?: boolean; eager?: boolean }) => (
  <img src={`/art/${name}${small ? '-s' : ''}.jpg`} alt="" width={small ? 720 : 1920} height={small ? 405 : 1080} loading={eager ? 'eager' : 'lazy'} />
);

function Hero({ open }: { open: (f: Film) => void }) {
  const [at, setAt] = useState(0);
  const [held, hold] = useState(false);
  const { c } = places[at];

  useEffect(() => {
    if (held || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setAt((i) => (i + 1) % places.length), 6500);
    return () => clearTimeout(timer);
  }, [at, held]);

  return (
    <section className={held ? 's-hero is-held' : 's-hero'} aria-label="Featured worlds">
      {places.map((p, i) => (
        <div key={p.img} className={i === at ? 's-hero__art is-on' : 's-hero__art'}><Art name={p.img} eager={i === 0} /></div>
      ))}
      <div className="s-wrap s-hero__copy">
        <p className="s-label">{c.subject}</p>
        <h1>Map and explainer videos for school topics.</h1>
        <p>Educational animation for geography, history, geopolitics, engineering and mathematics, so students can see where something happened and how it works.</p>
        <div className="s-actions">
          {c.videos.length
            ? <button className="s-btn s-btn--solid" onClick={() => open(films.find((f) => f.channel.slug === c.slug)!)}>▶ Watch a sample video</button>
            : <a className="s-btn s-btn--solid" href={c.url} target="_blank" rel="noopener">Visit the channel ↗</a>}
          <a className="s-btn" href="#work">For Education Providers</a>
        </div>
      </div>
      <ul className="s-wrap s-shelf" onMouseEnter={() => hold(true)} onMouseLeave={() => hold(false)}>
        {places.map((p, i) => (
          <li key={p.img}>
            <button aria-pressed={i === at} onClick={() => setAt(i)}>
              <Art name={p.img} small eager />
              <span>{p.c.subject}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Films({ open, filter, setFilter }: { open: (f: Film) => void; filter: string; setFilter: (s: string) => void }) {
  const [count, setCount] = useState(10);
  const all = filter === 'all' ? films : films.filter((f) => f.channel.slug === filter);
  useEffect(() => setCount(10), [filter]);

  return (
    <section className="s-section" id="films">
      <div className="s-wrap">
        <p className="s-label">Video library</p>
        <h2>Latest educational videos</h2>
        <div className="s-chips" role="group" aria-label="Filter by subject">
          <button aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All</button>
          {worlds.map((c) => <button key={c.slug} aria-pressed={filter === c.slug} onClick={() => setFilter(c.slug)}>{c.subject}</button>)}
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
        {count < all.length && <button className="s-btn s-more" onClick={() => setCount(count + 10)}>Show more videos</button>}
      </div>
    </section>
  );
}

/** Header shared by the studio pages. `base` prefixes the section links when we are not on the home page. */
export function Bar({ base = '' }: { base?: string }) {
  const [nav, setNav] = useState(false);
  return (
    <header className="s-bar">
      <a href={base || '#top'} aria-label="Scranton Animation Lab, home"><Wordmark /></a>
      <button className="s-menu" aria-expanded={nav} aria-controls="s-nav" onClick={() => setNav(!nav)}>{nav ? 'Close' : 'Menu'}</button>
      <nav id="s-nav" className={nav ? 's-nav is-open' : 's-nav'} aria-label="Primary">
        {menu.map(([href, label]) => <a key={href} href={base + href} onClick={() => setNav(false)}>{label}</a>)}
        <a href="/scranton-animation-lab/pricing.html">Pricing</a>
        <a href="/">Main site</a>
        <a className="s-nav__cta" href="/scranton-animation-lab/pricing.html#book">Book a call</a>
      </nav>
    </header>
  );
}

export function Foot() {
  return (
    <footer className="s-foot">
      <div className="s-wrap">
        <Wordmark />
        <ul aria-label="Channels">
          {data.map((c) => <li key={c.slug}><a href={c.url} target="_blank" rel="noopener">{c.name}</a></li>)}
        </ul>
        <div className="s-foot__base">
          <span>© {new Date().getFullYear()} Pritam Laskar.</span>
          <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
          <a href="/scranton-animation-lab/pricing.html">Pricing</a>
          <a href="/contact.html">Contact</a>
          <a href="/terms.html">Terms</a>
          <a href="/privacy-policy.html">Privacy</a>
        </div>
      </div>
    </footer>
  );
}

export default function Studio() {
  useReveal();
  const [filter, setFilter] = useState('all');
  const [film, setFilm] = useState<Film | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => { if (film) dialog.current?.showModal(); }, [film]);

  // "Now showing" keeps to engineering, ancient history and geopolitics: the newest one, then the next from each
  const showing = ['stubbornlittlefort', 'lineofcollapse', 'coolgeopoliticsguy'];
  const featured = films.find((f) => showing.includes(f.channel.slug)) ?? films[0];
  const next = showing.flatMap((slug) => films.filter((f) => f.channel.slug === slug && f.id !== featured.id).slice(0, 1));

  return (
    <>
      <Bar />

      <main id="top">
        <Hero open={setFilm} />

        <dl className="s-wrap s-stats">
          <div><dd>{totalFilms}</dd><dt>shorts published</dt></div>
          <div><dd>{compact(totalViews)}</dd><dt>views on YouTube</dt></div>
          <div><dd>{data.length}</dd><dt>channels</dt></div>
          <div><dd>2</dd><dt>languages: English and Hindi</dt></div>
        </dl>

        <section className="s-section" id="worlds">
          <div className="s-wrap">
            <p className="s-label">{places.length} channels</p>
            <h2>Explore by subject</h2>
            <p className="s-intro">Scranton Animation Lab is the animation studio of Pritam Laskar, working from Bangkok and Bengaluru. It makes curriculum-friendly map videos and animated explainers for classrooms, self study and exam preparation.</p>
            <ul className="s-bento">
              {places.map(({ c, img }) => (
                <li key={img} data-reveal>
                  <Art name={img} small={img !== 'math'} />
                  <div>
                    <h3>{c.subject}</h3>
                    <p>{c.line}</p>
                    <p className="s-bento__links">
                      <a href={c.url} target="_blank" rel="noopener" aria-label={`See the videos on ${c.name}`}>See the videos ↗</a>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="s-section s-now" aria-label="Latest film">
          <div className="s-wrap s-now__in">
            <button className="s-now__screen" onClick={() => setFilm(featured)} aria-label={`Play: ${featured.title}`}>
              <Still id={featured.id} />
              <span className="s-play" aria-hidden="true">▶</span>
            </button>
            <div>
              <p className="s-label">Now showing</p>
              <h2>{featured.title}</h2>
              <p className="s-intro">{featured.channel.name} · {date(featured.published)}</p>
              <ul className="s-next">
                {next.map((f) => (
                  <li key={f.id}>
                    <button onClick={() => setFilm(f)}>
                      <Still id={f.id} />
                      <span><b>{f.title}</b><small>{f.channel.name}</small></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Films open={setFilm} filter={filter} setFilter={setFilter} />

        <section className="s-section s-route" id="process">
          <div className="s-wrap">
            <p className="s-label">Process</p>
            <h2>How an explainer video is made</h2>
            <ol>
              {process.map(([title, text], i) => (
                <li key={title} data-reveal><span>{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="s-section s-work" id="work">
          <div className="s-wrap s-work__in">
            <div>
              <p className="s-label">For Education Providers</p>
              <h2>Custom curriculum map videos and explainers</h2>
              <p className="s-intro">For schools, textbook publishers, EdTech teams and NGOs. You receive the final MP4, a clean master without captions or watermark, and map stills. The videos shown here are original productions from our own channels, not client commissions.</p>
              <div className="s-actions">
                <a className="s-btn s-btn--solid" href="/scranton-animation-lab/pricing.html#book">Book a free 15 minute call</a>
                <a className="s-btn" href="/contact.html">Ask about a project</a>
              </div>
            </div>
            <ul>
              {offers.map(([title, text]) => <li key={title} data-reveal><h3>{title}</h3><p>{text}</p></li>)}
            </ul>
          </div>
        </section>
      </main>

      <Foot />

      {film && (
        <dialog ref={dialog} className="s-player" aria-label={film.title} onClose={() => setFilm(null)} onClick={(e) => e.target === dialog.current && setFilm(null)}>
          <button onClick={() => setFilm(null)} aria-label="Close player">✕</button>
          <iframe title={film.title} src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0&playsinline=1`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        </dialog>
      )}
    </>
  );
}
