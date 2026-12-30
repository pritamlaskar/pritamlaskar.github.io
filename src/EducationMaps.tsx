import { useEffect, useRef, useState } from 'react';
import Layout from './Layout';
import { useReveal } from './useReveal';
import channels from './videos.json';

type Video = (typeof channels)[number]['videos'][number] & { channel: (typeof channels)[number] };

const live = channels.filter((c) => c.videos.length);
const latest: Video[] = live
  .flatMap((c) => c.videos.map((v) => ({ ...v, channel: c })))
  .sort((a, b) => b.published.localeCompare(a.published));
const mostWatched = [...latest].sort((a, b) => b.views - a.views).slice(0, 4);
const totalViews = channels.reduce((n, c) => n + c.totalViews, 0);
const totalVideos = channels.reduce((n, c) => n + c.totalVideos, 0);
// the engineering channel always holds the spotlight, whatever it is called
const spotChannel = live.find((c) => c.slug === 'stubbornlittlefort') ?? live[0];
const series = latest.filter((v) => v.channel.slug === spotChannel.slug).slice(0, 4);
// newest Short from each of three channels, so the hero shows the range
const posters = latest.filter((v, i) => latest.findIndex((o) => o.channel.slug === v.channel.slug) === i).slice(0, 3);

const compact = (n: number) => new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
const views = (n: number) => (n ? `${compact(n)} view${n === 1 ? '' : 's'}` : 'Just uploaded');

/** A fixed UTC date in the prerendered page, "3 hours ago" once running in the browser. */
function when(iso: string, now: number) {
  const hours = Math.floor((now - Date.parse(iso)) / 36e5);
  if (now && hours < 1) return 'Just now';
  if (now && hours < 24) return `${hours}h ago`;
  if (now && hours < 24 * 7) return `${Math.floor(hours / 24)}d ago`;
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

// vertical full size thumbnail, with the standard one as a fallback
const Thumb = ({ id, eager }: { id: string; eager?: boolean }) => (
  <img src={`https://i.ytimg.com/vi/${id}/oardefault.jpg`} alt="" loading={eager ? 'eager' : 'lazy'} width="405" height="720"
    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }} />
);

const Avatar = ({ channel, size }: { channel: Video['channel']; size: number }) => (
  <img className="mv-avatar" src={channel.avatar} alt="" width={size} height={size} style={{ width: size, height: size }} loading="lazy" referrerPolicy="no-referrer" />
);

type Player = { playing: string; play: (key: string) => void };

function Screen({ v, slot, playing, play }: { v: Video; slot: string } & Player) {
  const key = slot + v.id;
  return (
    <div className="mv-screen">
      {playing === key ? (
        <iframe title={v.title} src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      ) : (
        <button onClick={() => play(key)} aria-label={`Play: ${v.title}`}>
          <Thumb id={v.id} />
          <span className="mv-play" aria-hidden="true">▶</span>
        </button>
      )}
    </div>
  );
}

function Reel({ now, ...player }: { now: number } & Player) {
  const [filter, setFilter] = useState('all');
  const rail = useRef<HTMLUListElement>(null);
  const shown = filter === 'all' ? latest : latest.filter((v) => v.channel.slug === filter);

  const pick = (slug: string) => {
    setFilter(slug);
    player.play('');
    rail.current?.scrollTo({ left: 0 });
  };
  const slide = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.85, behavior: 'smooth' });

  return (
    <>
      <div className="mv-bar">
        <div className="mv-chips" role="group" aria-label="Filter by channel">
          <button className="mv-chip" aria-pressed={filter === 'all'} onClick={() => pick('all')}>All</button>
          {live.map((c) => (
            <button key={c.slug} className="mv-chip" aria-pressed={filter === c.slug} onClick={() => pick(c.slug)}>
              <Avatar channel={c} size={24} />{c.subject}
            </button>
          ))}
        </div>
        <div className="mv-arrows">
          <button aria-label="Scroll to newer videos" onClick={() => slide(-1)}>←</button>
          <button aria-label="Scroll to older videos" onClick={() => slide(1)}>→</button>
        </div>
      </div>
      <ul className="mv-rail" ref={rail} tabIndex={0} aria-label="Recent videos, newest first">
        {shown.map((v) => (
          <li key={v.id}>
            <Screen v={v} slot="reel" {...player} />
            <div className="mv-meta">
              <Avatar channel={v.channel} size={36} />
              <div>
                <h3>{v.title}</h3>
                <p>{v.channel.name}</p>
                <p>{views(v.views)} · {when(v.published, now)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function Spotlight({ now, ...player }: { now: number } & Player) {
  const [id, setId] = useState(series[0].id);
  const v = series.find((s) => s.id === id) ?? series[0];
  const pick = (next: string) => {
    setId(next);
    player.play('');
  };

  return (
    <article className="mv-spot" data-reveal>
      <Screen v={v} slot="spot" {...player} />
      <div className="mv-spot__body">
        <div className="mv-tags">
          <span className="mv-tag mv-tag--hot">Now showing</span>
          <span className="mv-tag">{spotChannel.subject}</span>
          {v.id === series[0].id && <span className="mv-tag">Newest episode</span>}
        </div>
        <h2>{v.title}</h2>
        <p className="mv-by"><Avatar channel={spotChannel} size={52} /><span><b>{spotChannel.name}</b>{spotChannel.line}</span></p>
        <dl className="mv-tiles">
          <div><dt>Views</dt><dd>{v.views ? compact(v.views) : 'New'}</dd></div>
          <div><dt>Uploaded</dt><dd>{now ? when(v.published, now) : when(v.published, 0).replace(/ \d{4}$/, '')}</dd></div>
          <div><dt>Format</dt><dd>9:16</dd></div>
        </dl>
        <div className="mv-tags">
          {['3D built in code', 'Cutaway views', 'AI narration', 'English'].map((t) => <span key={t} className="mv-tag mv-tag--line">{t}</span>)}
        </div>
        {series.length > 1 && (
          <>
            <p className="mv-kicker">More from this series</p>
            <div className="mv-series">
              {series.map((e) => (
                <button key={e.id} aria-pressed={e.id === v.id} aria-label={e.title} title={e.title} onClick={() => pick(e.id)}><Thumb id={e.id} /></button>
              ))}
            </div>
          </>
        )}
        <a className="btn btn--light" href={spotChannel.url} target="_blank" rel="noopener">Visit the channel ↗</a>
      </div>
    </article>
  );
}

const pipeline = [
  ['Story', 'One clear question per video. Scripts are written and checked with AI assistance.'],
  ['World', 'Maps, models and camera moves are built and rendered from code, so a change is a re-render.'],
  ['Voice and finish', 'AI voice narration, timed captions and a final vertical cut.'],
];

const offers = [
  ['Curriculum map videos', 'Chapter-wise packs of 60 to 90 second map videos for textbooks, opened from a QR code on the page, in English and Hindi.'],
  ['Explainers for NGOs', 'Short map and 3D explainers for heritage, climate and education programmes.'],
  ['Scene packs', 'Animated maps and 3D scenes for creators and EdTech teams to use in their own lessons.'],
];

export default function EducationMaps() {
  useReveal();
  const [playing, play] = useState('');
  const [now, setNow] = useState(0);
  useEffect(() => setNow(Date.now()), []);
  const player = { playing, play };

  return (
    <Layout base="/">
      <section className="mv-hero">
        <div className="wrap mv-hero__in">
          <div>
            <p className="mv-kicker">For schools, textbook publishers, EdTech and NGOs</p>
            <h1>Curriculum Map and Explainer Videos</h1>
            <p className="mv-lead">Educational animated map videos and 3D explainer videos that help students see where something happened and how something works.</p>
            <div className="actions">
              <a className="btn btn--light" href="#reel">Watch the reel</a>
              <a className="btn mv-ghost" href="/#book">Book a free 15 minute call</a>
            </div>
          </div>
          <div className="mv-posters" aria-hidden="true">
            {posters.map((v) => (
              <div className="mv-poster" key={v.id}>
                <Thumb id={v.id} eager />
                <span><Avatar channel={v.channel} size={26} />{v.channel.subject}</span>
              </div>
            ))}
          </div>
        </div>
        <dl className="wrap mv-stats">
          <div><dt>Shorts published</dt><dd>{totalVideos}</dd></div>
          <div><dt>Total views</dt><dd>{compact(totalViews)}</dd></div>
          <div><dt>Channels</dt><dd>{channels.length}</dd></div>
          <div><dt>Latest upload</dt><dd>{when(latest[0].published, now)}</dd></div>
        </dl>
      </section>

      <section className="mv">
        <div className="wrap mv-premiere">
          <Spotlight now={now} {...player} />
          <aside className="mv-board" data-reveal>
            <h3 className="mv-sub">Most watched recently</h3>
            <ol className="mv-top">
              {mostWatched.map((v, i) => (
                <li key={v.id}>
                  <a href={`https://www.youtube.com/shorts/${v.id}`} target="_blank" rel="noopener">
                    <span className="mv-rank">{i + 1}</span>
                    <Thumb id={v.id} />
                    <span className="mv-top__text">
                      <em className="mv-tag mv-tag--soft">{v.channel.subject}</em>
                      <b>{v.title}</b>
                      <small><Avatar channel={v.channel} size={18} />{views(v.views)} · {when(v.published, now)}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section className="mv mv--tint" id="reel">
        <div className="wrap">
          <h2>Animated map and 3D explainer video portfolio</h2>
          <p className="mv-intro">Educational animation for geography, history, geopolitics, engineering, mathematics and exam preparation. These are original productions from my own channels, not client commissions, shown newest first with YouTube view counts updated through the day.</p>
          <Reel now={now} {...player} />
        </div>
      </section>

      <section className="mv">
        <div className="wrap">
          <h2>The channels</h2>
          <ul className="mv-studios">
            {channels.map((c) => (
              <li key={c.slug} data-reveal>
                <div className="mv-banner" aria-hidden="true">
                  {c.videos.length ? c.videos.slice(0, 3).map((v) => <Thumb key={v.id} id={v.id} />) : <span>Premiering soon</span>}
                </div>
                <div className="mv-studio">
                  <Avatar channel={c} size={84} />
                  <div className="mv-tags">
                    <span className="mv-tag mv-tag--soft">{c.subject}</span>
                    {!c.videos.length && <span className="mv-tag mv-tag--hot">Coming soon</span>}
                  </div>
                  <h3>{c.name}</h3>
                  <p>{c.line}</p>
                  {c.videos.length > 0 && (
                    <dl className="mv-tiles mv-tiles--light">
                      <div><dt>Shorts</dt><dd>{c.totalVideos}</dd></div>
                      <div><dt>Views</dt><dd>{compact(c.totalViews)}</dd></div>
                    </dl>
                  )}
                  <a className="mv-link" href={c.url} target="_blank" rel="noopener">Watch on YouTube ↗</a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mv mv--tint">
        <div className="wrap">
          <h2>How a film gets made</h2>
          <ol className="mv-steps">
            {pipeline.map(([title, text], i) => (
              <li key={title} data-reveal>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mv">
        <div className="wrap">
          <div className="mv-cta">
          <h2>What I can make for you</h2>
          <ul className="mv-offers">
            {offers.map(([title, text]) => (
              <li key={title} data-reveal>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <p className="mv-intro">You receive the final MP4, a clean master without captions or watermark, and map stills.</p>
          <div className="actions">
            <a className="btn btn--light" href="/contact.html">Ask about a project</a>
          </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
