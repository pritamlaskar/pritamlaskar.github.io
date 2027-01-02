import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useReveal } from '../useReveal';
import { LINKEDIN } from '../data';
import Booking from '../Booking';
import data from '../videos.json';
import sprouting from './sprouting.json';

// '/' on scrantonanimation.com, the folder address on the personal site
const ROOT: string = import.meta.env.VITE_STUDIO_ROOT ?? '/scranton-animation-lab/';
// the legal pages live on the personal site
const LEGAL = ROOT === '/' ? 'https://pritamlaskar.github.io' : '';
const EMAIL = 'itspmlaskar@gmail.com';
const href = (page: string) => (page === 'index' ? ROOT : `${ROOT}${page}.html`);
const SAMPLE = `${href('contact')}#brief`;

// the six Scranton subjects, in the order they are offered. Other channels never count towards totals here.
const subjects = [
  { slug: 'geographyfromscranton', art: 'geo', page: '3d-maps', grades: 'Grades 6 to 10 · UK KS3 to GCSE', align: 'NGSS Earth systems, C3 Geography, KS3 physical processes' },
  { slug: 'lineofcollapse', art: 'medieval', page: '3d-maps', grades: 'Grades 7 to 12 · UK KS3 to GCSE', align: 'C3 History turning points, KS3 and GCSE history' },
  { slug: 'stubbornlittlefort', art: 'eng', page: 'stem', grades: 'Grades 6 to 10 · UK KS3 to KS4', align: 'NGSS engineering design, KS3 design and technology' },
  { slug: 'mathematicsfromscranton', art: 'math', page: 'stem', grades: 'Grades 6 to 12 · UK KS3 to GCSE', align: 'Common Core geometry, KS3 and GCSE mathematics' },
  { slug: 'sciencefromscranton', art: '', page: 'stem', grades: 'Grades 5 to 9 · UK KS2 to KS3', align: 'NGSS physical, life and Earth science, KS3 science' },
  { slug: 'economicsfromscranton', art: '', page: 'stem', grades: 'Grades 9 to 12 · UK GCSE', align: 'C3 Economics, GCSE economics and business' },
].map((s) => ({ ...s, c: data.find((c) => c.slug === s.slug)! }));

type Subject = (typeof subjects)[number];
type Film = Subject['c']['videos'][number];

const made = subjects.reduce((n, s) => n + s.c.totalVideos, 0);
const madeLabel = `${Math.floor(made / 10) * 10}+`;

const family = [
  ['The Eastern Theatre', 'UC-xVwbTWeCeV2tiuLXyyrkg', 'Animated stories from the Second World War in Asia.'],
  ['The Sprouting Kitchen', 'UCPSFCi72I8LII_QU8dT4Uqg', 'Vegan recipes and the food science behind them.'],
  ['Geopolitics From Scranton', 'UC5q_LzQbhDO65KOghgKrnSw', 'Trade routes, resources and industry on the map.'],
  ['Map Neeti', 'UCr1aZUGB6Goyrv6Zn0SxQ-g', 'World affairs on a 3D globe, in Hindi.'],
];

const menu = [['index', 'Home'], ['about', 'About'], ['process-and-accuracy', 'How I Work'], ['for-publishers', 'For Publishers'], ['for-edtech', 'For EdTech'], ['for-education-providers', 'For Education Providers'], ['samples', 'My Work'], ['pricing', 'Pricing']];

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

function Bar({ page }: { page: string }) {
  const [nav, setNav] = useState(false);
  return (
    <header className="s-bar">
      <a href={ROOT} aria-label="Scranton Animation Lab, home"><Wordmark /></a>
      <button className="s-menu" aria-expanded={nav} aria-controls="s-nav" onClick={() => setNav(!nav)}>{nav ? 'Close' : 'Menu'}</button>
      <nav id="s-nav" className={nav ? 's-nav is-open' : 's-nav'} aria-label="Primary">
        {menu.map(([p, label]) => <a key={p} href={p === 'index' ? ROOT : href(p)} aria-current={p === page ? 'page' : undefined}>{label}</a>)}
        <a className="s-nav__cta" href={SAMPLE}>Get a free sample</a>
      </nav>
    </header>
  );
}

const Foot = () => (
  <footer className="s-foot">
    <div className="s-wrap">
      <Wordmark />
      <div className="s-foot__base">
        <span>© {new Date().getFullYear()} Scranton Animation Lab.</span>
        <a href={`${LEGAL}/privacy-policy.html`}>Privacy</a>
        <a href={`${LEGAL}/terms.html`}>Terms</a>
        <a href={`${href('process-and-accuracy')}#accessibility`}>Accessibility statement</a>
        <a href={`${href('process-and-accuracy')}#ai`}>How I use AI</a>
        <a href={href('samples') + '#archive'}>YouTube showcase archive</a>
        <a href={href('pricing') + '#faq'}>FAQ</a>
        <a href={href('contact')}>Contact</a>
        <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
      </div>
    </div>
  </footer>
);

/* ---------- blocks used on more than one page ---------- */

const Section = ({ label, title, id, tint, children }: { label: string; title: string; id?: string; tint?: boolean; children: ReactNode }) => (
  <section className={tint ? 's-section s-tint' : 's-section'} id={id}>
    <div className="s-wrap"><p className="s-label">{label}</p><h2>{title}</h2>{children}</div>
  </section>
);

const Cards = ({ items, cols = 3 }: { items: [string, ReactNode][]; cols?: 2 | 3 | 4 }) => (
  <ul className={`s-cards s-cards--${cols}`}>
    {items.map(([title, text]) => <li key={title} data-reveal><h3>{title}</h3><div>{text}</div></li>)}
  </ul>
);

const PageHead = ({ label, title, children }: { label: string; title: string; children: ReactNode }) => (
  <section className="s-section s-head">
    <div className="s-wrap">
      <p className="s-label">{label}</p>
      <h1>{title}</h1>
      <p className="s-intro">{children}</p>
    </div>
  </section>
);

// click to load, so no video player or tracker is on the page until someone asks for it
function Player({ film, playing, play, eager }: { film: Film; playing: boolean; play: () => void; eager?: boolean }) {
  return (
    <div className="s-screen">
      {playing
        ? <iframe title={film.title} src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0&playsinline=1`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        : (
          <button onClick={play} aria-label={`Play: ${film.title}`}>
            <img src={`https://i.ytimg.com/vi/${film.id}/oardefault.jpg`} alt="" loading={eager ? 'eager' : 'lazy'} width="405" height="720" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `https://i.ytimg.com/vi/${film.id}/hqdefault.jpg`; }} />
            <span className="s-play" aria-hidden="true">▶</span>
          </button>
        )}
    </div>
  );
}

function Showcase({ only, per = 4 }: { only?: string[]; per?: number }) {
  const list = subjects.filter((s) => !only || only.includes(s.slug));
  const [at, setAt] = useState(list[0].slug);
  const [playing, play] = useState('');
  const s = list.find((x) => x.slug === at)!;
  const films = [...s.c.videos].sort((a, b) => b.views - a.views).slice(0, per);
  return (
    <>
      <div className="s-chips" role="group" aria-label="Choose a subject">
        {list.map((x) => <button key={x.slug} aria-pressed={x.slug === at} onClick={() => setAt(x.slug)}>{x.c.subject}</button>)}
      </div>
      <p className="s-badges"><b>{s.grades}</b><span>Can be aligned to: {s.align}</span></p>
      {films.length ? (
        <ul className="s-grid s-grid--4">
          {films.map((f) => (
            <li key={f.id}>
              <Player film={f} playing={playing === f.id} play={() => play(f.id)} />
              <h3>{f.title}</h3>
            </li>
          ))}
        </ul>
      ) : <p className="s-intro">The first {s.c.subject.toLowerCase()} videos publish from 3 January 2027 and will appear here.</p>}
      <p className="s-note">Short-form samples from my own channels. Your video can be widescreen, vertical, square or any custom size, short or long.</p>
    </>
  );
}

const Formats = () => (
  <Section label="Any length, any screen" title="Long lessons, short clips and everything between" id="formats">
    <p className="s-intro">One topic can be a full classroom lesson, a quick revision clip or a post for your app. Tell me the screen and the length, and I make the video to fit.</p>
    <ul className="s-formats">
      {([
        ['wide', 'eng', '16:9 widescreen', 'Classroom screens, courses and learning platforms'],
        ['tall', 'vertical', '9:16 vertical', 'Phones, apps and social media'],
        ['square', 'math-square', '1:1 square', 'Feeds, slides and digital books'],
        ['ultra', 'medieval', 'Custom sizes', '4:5, ultra-wide for video walls, kiosks and anything else'],
      ] as const).map(([shape, art, title, use]) => (
        <li key={shape} className={`s-format s-format--${shape}`} data-reveal>
          <img src={`/art/${art}.jpg`} alt="" loading="lazy" width="1920" height="1080" />
          <div><h3>{title}</h3><p>{use}</p></div>
        </li>
      ))}
    </ul>
    <Cards cols={2} items={[
      ['Long form: 3 minutes and more', 'Full lessons, chapter series and course modules that build an idea step by step.'],
      ['Short form: under 3 minutes', 'Lesson openers, concept explainers, revision clips and vertical videos.'],
    ]} />
  </Section>
);

const steps: [string, ReactNode][] = [
  ['1. Share your topic', 'A textbook page, a lesson outline or just an idea.'],
  ['2. Approve the script', 'You check every fact, word and label before I animate.'],
  ['3. Review the video', 'I adjust it until it matches the way you teach.'],
  ['4. Start using it', 'Ready-to-use files with captions, in the sizes you need.'],
];

const trust: [string, string][] = [
  ['Facts checked by people', 'Every script is checked against reliable sources by a person, not left to a machine.'],
  ['You approve first', 'Nothing is animated until you are happy with the words, numbers, maps and labels.'],
  ['Made for every learner', 'Captions, transcripts, clear labels and calm pacing.'],
  ['Yours to use', 'On final payment the finished videos are yours, ready for your classroom, book or app.'],
];

const Cta = () => (
  <section className="s-section s-tint">
    <div className="s-wrap">
      <p className="s-label">Free sample</p>
      <h2>See your own lesson animated, free, before you decide</h2>
      <p className="s-intro">Send me a topic and I make you a sample of up to 3 minutes. Choose the style, length, screen size and language. No payment and no commitment.</p>
      <div className="s-actions">
        <a className="s-btn s-btn--solid" href={SAMPLE}>Get my free sample</a>
        <a className="s-btn" href={`${href('contact')}#book`}>Book a 15 minute call</a>
      </div>
    </div>
  </section>
);

const Summary = () => (
  <p className="s-summary">Scranton Animation Lab makes educational animation videos and animated explainers for schools, publishers, EdTech companies, NGOs and non-profits: geography, history, science, maths, engineering and economics for Grades 5 to 12, long or short, in any screen size.</p>
);

/* ---------- pages ---------- */

const heroScenes = [['Geography', 'geo'], ['History', 'medieval'], ['Mathematics', 'math'], ['Engineering', 'eng']];

function Home() {
  const [scene, setScene] = useState(0);
  return (
    <>
      <section className="s-hero">
        <div className="s-wrap">
          <p className="s-label">For schools, publishers and EdTech</p>
          <h1>Educational animation videos that make hard lessons easy.</h1>
          <p className="s-hero__sub">Accurate, engaging explainer videos built around your curriculum, so students can see how things work and remember them.</p>
          <div className="s-actions">
            <a className="s-btn s-btn--solid" href={SAMPLE}>Get a free sample, up to 3 minutes</a>
            <a className="s-btn" href="#samples">Watch my videos</a>
          </div>
          <figure className="s-stage">
            {heroScenes.map(([name, art], i) => <img key={art} className={i === scene ? 'is-on' : ''} src={`/art/${art}.jpg`} alt={`${name} animation artwork`} width="1920" height="1080" />)}
          </figure>
          <div className="s-chips" role="group" aria-label="Preview a subject">
            {heroScenes.map(([name], i) => <button key={name} aria-pressed={i === scene} onClick={() => setScene(i)}>{name}</button>)}
          </div>
          <ul className="s-strip">
            <li><b>Free sample</b> up to 3 minutes</li>
            <li><b>Fact-checked</b> and approved by you</li>
            <li><b>Long and short</b> any screen size</li>
            <li><b>{madeLabel}</b> lessons already made</li>
          </ul>
        </div>
      </section>

      <Section label="Why me" title="Videos your teachers can trust and your students will watch">
        <Cards items={[
          ['Accurate first', 'Wrong facts lose trust. Every script is checked by a person and approved by you before I animate.'],
          ['Students get it', 'Maps, models and step-by-step motion turn an abstract idea into something they can see.'],
          ['Made your way', 'Your syllabus, reading level, language, style and screen size. Changes are easy to make.'],
          ['Just me, fully focused', 'No team and no outsourcing. One person makes your video from first message to final file.'],
        ]} cols={4} />
      </Section>

      <Formats />

      <Section label="My work" title="Watch how I explain" id="samples" tint>
        <Showcase />
        <div className="s-actions"><a className="s-btn" href={href('samples')}>See more videos</a></div>
      </Section>

      <Section label="Subjects" title="Subjects I bring to life">
        <ul className="s-bento">
          {subjects.map((s) => (
            <li key={s.slug} data-reveal>
              {s.art ? <img src={`/art/${s.art}-s.jpg`} alt="" loading="lazy" width="720" height="405" /> : <span className={`s-plate s-plate--${s.c.subject.toLowerCase()}`} />}
              <div>
                <h3>{s.c.subject}</h3>
                <p>{s.c.line}</p>
                <p className="s-bento__links"><a href={href(s.page)}>See examples →</a></p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Who I help" title="Made for the people who create lessons" tint>
        <Cards items={[
          ['Schools and teachers', <><p>Bring difficult chapters to life in class and give students something to revise from.</p><a href={href('contact')}>Talk to me →</a></>],
          ['Publishers', <><p>Add videos to your books and digital courses that match each chapter.</p><a href={href('for-publishers')}>For publishers →</a></>],
          ['EdTech and learning apps', <><p>Fill your lesson library with videos that keep learners coming back.</p><a href={href('for-edtech')}>For EdTech →</a></>],
          ['Education providers', <><p>Help NGOs, non-profits and training programmes explain their lessons and their work.</p><a href={href('for-education-providers')}>For education providers →</a></>],
        ]} cols={4} />
      </Section>

      <Section label="How it works" title="Four simple steps">
        <Cards cols={4} items={steps} />
      </Section>

      <Cta />
      <div className="s-wrap"><Summary /></div>
    </>
  );
}

const ForEdtech = () => (
  <>
    <PageHead label="For EdTech and learning apps" title="Explainer videos that keep learners watching">
      Give every topic in your app a clear, accurate video, without building an animation team.
    </PageHead>
    <Section label="Why teams choose me" title="More lessons, less effort" tint>
      <Cards items={[
        ['Fits your product', 'Vertical for phones, widescreen for courses, or a custom size for your player.'],
        ['A consistent series', 'One look and voice across a whole unit or library.'],
        ['Reach more learners', 'The same lesson in other languages, with translated labels and captions.'],
        ['Easy to update', 'Syllabus changed? I revise the video without starting again.'],
        ['No adverts', 'You get video files for your own app, with nothing to distract your learners.'],
        ['Try before you buy', 'A free sample of up to 3 minutes on a topic you choose.'],
      ]} />
    </Section>
    <Formats />
    <Cta />
  </>
);

const ForPublishers = () => (
  <>
    <PageHead label="For publishers" title="Turn your chapters into videos students remember">
      Animated lessons that match your books, your syllabus and your editorial standards.
    </PageHead>
    <Section label="Why publishers choose me" title="Your content, brought to life" tint>
      <Cards cols={2} items={[
        ['Matched to your curriculum', 'NGSS, Common Core, C3, the UK National Curriculum, IB and others. You lead the teaching; I make it visible.'],
        ['Your editors stay in charge', 'They approve each script, map and label before I animate.'],
        ['Confidential', 'Your unpublished material stays private, with an NDA if you need one.'],
        ['Print to digital', 'Videos that open from a QR code on the page or sit inside your digital course.'],
      ]} />
    </Section>
    <Section label="How it works" title="Four simple steps"><Cards cols={4} items={steps} /></Section>
    <Cta />
  </>
);

const Channels = () => {
  const all = [...subjects.map((s) => s.c), ...data.filter((c) => family.some(([, id]) => id === c.id)), sprouting];
  const total = (key: 'totalVideos' | 'totalViews') => all.reduce((n, c) => n + c[key], 0).toLocaleString('en-US');
  return (
    <Section label="My channels" title="Watch my work in public" id="archive" tint>
      <ul className="s-stats">
        <li><strong>{all.length}</strong>channels</li>
        <li><strong>{total('totalVideos')}</strong>videos and lessons published</li>
        <li><strong>{total('totalViews')}</strong>views on YouTube</li>
      </ul>
      <ul className="s-channels">{subjects.map((s) => <Channel key={s.slug} id={s.c.id} name={s.c.name} text={s.c.line} banner="scranton" />)}</ul>
      <h3 className="s-sub">Other channels in the family</h3>
      <ul className="s-channels s-channels--family">{family.map(([name, id, text]) => <Channel key={id} id={id} name={name} text={text} banner={id} />)}</ul>
    </Section>
  );
};

const Samples = () => (
  <>
    <PageHead label="My work" title="Educational animation examples">
      Pick a subject and watch. These are my own original productions. Want to see your topic? Ask for a free sample.
    </PageHead>
    <section className="s-section s-tint"><div className="s-wrap"><Showcase per={8} /></div></section>
    <Formats />
    <Channels />
    <Cta />
  </>
);

const Maps = () => (
  <>
    <PageHead label="Geography and history" title="Animated map videos that show where and why">
      Rivers, mountains, trade routes and turning points in history, explained on maps students can follow.
    </PageHead>
    <Section label="Good fits" title="What maps explain best" tint>
      <Cards items={[
        ['Physical geography', 'Plate movement, monsoons, glaciers, rivers, deserts and lakes.'],
        ['Human geography', 'Trade routes, narrow straits, settlement and how places connect.'],
        ['History', 'How famous turning points unfolded, without gore.'],
      ]} />
      <Showcase only={['geographyfromscranton', 'lineofcollapse']} />
    </Section>
    <Cta />
  </>
);

const Stem = () => (
  <>
    <PageHead label="Science, maths, engineering and economics" title="Show how it works, not just the answer">
      Animated explainers that turn formulas and processes into something students can picture.
    </PageHead>
    <Section label="Examples" title="Four subjects, one clear style of teaching" tint>
      <Showcase only={['stubbornlittlefort', 'mathematicsfromscranton', 'sciencefromscranton', 'economicsfromscranton']} />
    </Section>
    <Cta />
  </>
);

const ForProviders = () => (
  <>
    <PageHead label="For education providers" title="Clear videos for programmes that teach and inform">
      For NGOs, non-profits, foundations, training providers and museums who need people to understand something and act on it.
    </PageHead>
    <Section label="What I can make" title="Videos that carry your message" tint>
      <Cards items={[
        ['Lessons and training', 'Turn course and training material into short, clear animated lessons.'],
        ['Programme explainers', 'Show funders and communities what a programme does and how it works.'],
        ['Project updates', 'Report progress in a video that people will actually watch.'],
        ['Awareness campaigns', 'Explain a health, climate or civic topic in plain language.'],
        ['Many languages', 'The same video with translated captions and labels for each audience.'],
        ['Any screen', 'Widescreen for a hall, vertical for phones, or a custom size.'],
      ]} />
    </Section>
    <Section label="How it works" title="Four simple steps"><Cards cols={4} items={steps} /></Section>
    <Cta />
  </>
);

const faqs: [string, string][] = [
  ['Are you a team or an agency?', 'Neither. It is only me. I make your video myself, give it my full focus and do not outsource the work to others.'],
  ['How much does a video cost?', 'The price is based on what you need delivered: the number of videos, their length, style, screen sizes and languages. Tell me that and I will send you a quote.'],
  ['Can I see something before I pay?', 'Yes. I make a free sample of up to 3 minutes on a topic you choose, with no commitment.'],
  ['How can I pay?', 'By PayPal, or by local bank transfer in the EU, UK and US. Payment options are flexible and we agree them before work starts.'],
  ['Which time zone do you work in?', 'A flexible one. Tell me where you are and we will find times that suit you.'],
  ['Can you check the facts?', 'Yes. Every fact is checked by a person, and you approve the script before anything is animated.'],
  ['Do you offer a human voiceover?', 'Videos use AI voices. I do not have human voice artists: if you want a human voice, you provide the artist and we work together at every step.'],
  ['Who owns the finished video?', 'Once paid in full, you own the final deliverables created specifically for you.'],
];

const Pricing = () => (
  <>
    <PageHead label="Pricing" title="Priced on what you need delivered">
      No fixed packages. You get a quote based on your deliverables, after you have seen a free sample.
    </PageHead>
    <Section label="How it works" title="Flexible pricing and payment" tint>
      <Cards items={[
        ['Based on deliverables', 'Number of videos, length, style, screen sizes and languages set the price.'],
        ['Flexible payment', 'PayPal, or local bank transfer in the EU, UK and US.'],
        ['Flexible time zone', 'I fit around where you are, so we can talk and review when it suits you.'],
      ]} />
    </Section>
    <Section label="FAQ" title="Common questions" id="faq">
      <div className="s-faq">{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </Section>
    <Cta />
  </>
);

const Process = () => (
  <>
    <PageHead label="How I work" title="Accuracy you can check at every step">
      You see and approve the facts before anything is animated, and again in the finished video.
    </PageHead>
    <Section label="Steps" title="Four simple steps"><Cards cols={4} items={steps} /></Section>
    <Section label="Quality" title="What I promise" tint><Cards cols={4} items={trust} /></Section>
    <Section label="Transparency" title="How I use AI" id="ai">
      <p className="s-intro">I may use AI tools to help with first drafts, and my channel videos use AI voices. A person checks every fact. Your videos use AI voices too. I do not have human voiceover artists: if you want a human voice, you provide the voice artist and I work with them together at every step. Some artwork on this website is AI-generated. Your material is not used to train AI models.</p>
    </Section>
    <Section label="Accessibility" title="For every learner" id="accessibility" tint>
      <Cards cols={2} items={[
        ['Your videos', 'Checked captions, a transcript, readable labels and narration that describes what changes on screen, prepared for WCAG 2.2 AA.'],
        ['This website', <>I aim for WCAG 2.2 AA and the site has not had an outside audit. Sample videos play through YouTube and do not yet have my own transcripts. Tell me about any barrier at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>],
      ]} />
    </Section>
    <Cta />
  </>
);

const Channel = ({ id, name, text, banner }: { id: string; name: string; text: string; banner: string }) => (
  <li className="s-channel">
    <a href={`https://www.youtube.com/channel/${id}`} target="_blank" rel="noopener">
      <img className="s-channel__banner" src={`/art/channels/${banner}-banner.jpg`} alt="" loading="lazy" width="1060" height="274" />
      <img className="s-channel__dp" src={`/art/channels/${id}.jpg`} alt="" loading="lazy" width="240" height="240" />
      <div>
        <h3>{name}</h3>
        <p>{text}</p>
        <span>
          <svg viewBox="0 0 28 20" width="20" height="14" aria-hidden="true"><rect width="28" height="20" rx="5" fill="#ff0000" /><path d="M11.2 5.6 18.6 10l-7.4 4.4z" fill="#fff" /></svg>
          Watch on YouTube <i aria-hidden="true">→</i>
        </span>
      </div>
    </a>
  </li>
);

const story = [
  ['2020 to 2021', 'Where video began: the United Nations', 'I started producing video with the United Nations Volunteers programme, turning project updates and programme work into content people would watch and understand. Alongside it I managed project data, prepared reports and wrote the procedures behind the work.'],
  ['2023 to 2024', 'Ireland: data and systems', 'A scholarship took me to University College Dublin. I then worked in reporting and information systems, including at Tesco Ireland, building automated data workflows. It taught me to check numbers before I present them.'],
  ['Today', 'AI and automation', 'I moved into a founder\u2019s office at a Y Combinator company, then into data and automation engineering in education technology. I build pipelines that collect, validate and report information, and I use AI inside them every day.'],
  ['The studio', 'A new way to produce animation', 'Scranton Animation Lab brings the two halves together. AI and automation take care of the slow, repetitive parts of production, so a lesson that once needed a large team can be made quickly, changed easily and offered in any size. The facts and the final say stay with people.'],
];

const About = () => (
  <>
    <section className="s-section s-about">
      <div className="s-wrap s-about__grid">
        <img className="s-about__photo" src="/art/pritam.jpg" alt="Pritam, founder of Scranton Animation Lab" width="658" height="788" />
        <div>
          <p className="s-label">About</p>
          <h1>Hello, I’m Pritam.</h1>
          <p className="s-intro">I run Scranton Animation Lab. I am a video producer turned data, automation and AI specialist, and I make animation that helps students understand hard ideas.</p>
          <p className="s-intro">It is only me, not a team. I put my full focus on your video, do not outsource it to others, and fit around your time zone.</p>
          <div className="s-actions">
            <a className="s-btn s-btn--solid" href={SAMPLE}>Get a free sample</a>
            <a className="s-btn" href="https://www.linkedin.com/in/pritamlaskar/" target="_blank" rel="noopener">Connect on LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
    <Section label="My story" title="From United Nations video to AI-assisted animation" tint>
      <ol className="s-story">{story.map(([when, title, text]) => <li key={when}><span>{when}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
    </Section>
    <Section label="How I use AI" title="Fast where it helps, careful where it counts">
      <Cards cols={3} items={[
        ['Production at speed', 'Automated pipelines handle drafts, animation steps, voices and file versions.'],
        ['Facts checked by a person', 'AI can be wrong. Every fact is checked, and you approve the script before it is animated.'],
        ['Always improving', 'Tools change quickly. I test new ones and use those that make lessons clearer.'],
      ]} />
    </Section>
    <Cta />
  </>
);

function Brief() {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [...f].map(([k, v]) => `${k}: ${v}`).join('\n');
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Free sample request: ' + f.get('Organisation'))}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form className="s-form" onSubmit={send}>
      <label>Name<input name="Name" autoComplete="name" required /></label>
      <label>Work email<input name="Work email" type="email" autoComplete="email" required /></label>
      <label>Organisation<input name="Organisation" autoComplete="organization" required /></label>
      <label>Organisation type<select name="Organisation type" defaultValue="School"><option>School</option><option>EdTech company</option><option>Publisher</option><option>Content studio</option><option>NGO or museum</option><option>Other</option></select></label>
      <label>Screen size<select name="Screen size"><option>16:9 widescreen</option><option>9:16 vertical</option><option>Square or 4:5</option><option>Custom</option><option>Not sure yet</option></select></label>
      <label>Length<select name="Length"><option>Under 1 minute</option><option>1 to 3 minutes</option><option>Longer than 3 minutes</option><option>Not sure yet</option></select></label>
      <label className="s-form__wide">Your topic, lesson or link<textarea name="Topic" rows={4} required /></label>
      <label className="s-form__wide">Timeline (optional)<input name="Timeline" /></label>
      <button className="s-btn s-btn--solid" type="submit">Get my free sample</button>
      <p className="s-note">This opens your email app with the request filled in. You can also write to {EMAIL}.</p>
    </form>
  );
}

const Contact = () => (
  <>
    <PageHead label="Contact" title="Get your free sample">
      Up to 3 minutes, made around your topic, in the style, size and language you want. No payment and no commitment.
    </PageHead>
    <section className="s-section s-tint" id="brief"><div className="s-wrap"><Brief /></div></section>
    <Section label="Prefer to talk" title="Book a 15 minute call" id="book"><Booking color="07182a" /></Section>
  </>
);

const pages: Record<string, () => ReactNode> = {
  index: Home, 'for-edtech': ForEdtech, 'for-publishers': ForPublishers, samples: Samples, '3d-maps': Maps, stem: Stem,
  'process-and-accuracy': Process, about: About, contact: Contact, 'for-education-providers': ForProviders, pricing: Pricing,
};

export default function Studio({ page }: { page: string }) {
  useReveal();
  const Page = pages[page] ?? Home;
  // links to a section on another page land before React has drawn it in development
  const done = useRef(false);
  useEffect(() => {
    if (!done.current && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    done.current = true;
  }, []);
  return (
    <>
      <Bar page={page} />
      <main id="top"><Page /></main>
      <Foot />
    </>
  );
}
