import { useEffect, useRef, useState, type ReactNode } from 'react';
import Layout from './Layout';
import * as d from './data';
import { useReveal } from './useReveal';

const CALENDLY = 'https://calendly.com/itspmlaskar/get-to-know-call?hide_gdpr_banner=1&primary_color=0b5fd6';

declare global {
  interface Window {
    Calendly?: { initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void };
  }
}

function Section({ id, label, title, intro, tone, center, children }: {
  id: string; label: string; title: string; intro?: string; tone?: 'tint' | 'dark' | 'brand'; center?: boolean; children: ReactNode;
}) {
  return (
    <section id={id} className={tone ? `section section--${tone}` : 'section'}>
      <div className="wrap">
        <header className={center ? 'section__head section__head--center' : 'section__head'} data-reveal>
          <p className="label">{label}</p>
          <h2>{title}</h2>
          {intro && <p className="intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

/** Hero card: an example of a connected workflow. */
function WorkflowCard() {
  return (
    <div className="check" aria-label="Example connected workflow">
      <div className="check__bar">
        <span>Enquiry to dashboard</span>
        <span className="check__live">Automated</span>
      </div>
      <ol>
        {d.flow.map(([title, detail], i) => (
          <li key={title} style={{ animationDelay: `${i * 0.9}s` }}>
            <span className="check__dot" style={{ animationDelay: `${i * 0.9}s` }}>✓</span>
            <div><strong>{title}</strong><small>{detail}</small></div>
          </li>
        ))}
      </ol>
      <p className="check__foot">Illustrative workflow. Yours is built around the tools you use.</p>
    </div>
  );
}

/** Shows what an accuracy check catches, on a made up spec card. */
function Solutions() {
  const [active, setActive] = useState(0);
  const s = d.services[active];
  return (
    <div className="lab" data-reveal>
      <div className="lab__list" role="tablist" aria-label="What I can take on">
        {d.services.map((item, i) => (
          <button key={item.title} role="tab" aria-selected={i === active} onClick={() => setActive(i)}>
            <span>0{i + 1}</span>{item.problem}
          </button>
        ))}
      </div>
      <div className="lab__panel" role="tabpanel" key={active}>
        <h3>{s.title}</h3>
        <p>{s.text}</p>
        <div className="lab__diagram">
          <ul className="lab__col">
            <li className="lab__colh">You provide</li>
            {s.ins.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <div className="lab__link" aria-hidden="true"><i /><span>My system</span><i /></div>
          <ul className="lab__col lab__col--out">
            <li className="lab__colh">You get</li>
            {s.outs.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <p className="lab__tools">{s.tools}</p>
      </div>
    </div>
  );
}

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = d.shots;

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open !== null && !el.open) el.showModal();
    if (open === null && el.open) el.close();
  }, [open]);

  const step = (n: number) => setOpen((i) => (i === null ? null : (i + n + shown.length) % shown.length));
  const current = open !== null ? shown[open] : undefined;

  return (
    <div className="gallery">
      <div className="gallery__bar" data-reveal>
        <p className="gallery__count">Selected graphics, September to November 2026 · tap one to enlarge</p>
      </div>

      <ul className="shots">
        {shown.map((s, i) => (
          <li key={s.file}>
            <button className="shot" onClick={() => setOpen(i)} aria-label={`Enlarge: ${s.title}`}>
              <img src={`/assets/rsg/${s.file}.webp`} alt={s.alt} width="1080" height="1350" loading="lazy" />
              <span className="shot__meta"><b>{s.format}</b> · {s.month}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className="lightbox" aria-label="Graphic viewer"
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === dialog.current) setOpen(null); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
        {current && (
          <figure>
            <img src={`/assets/rsg/${current.file}.webp`} alt={current.alt} />
            <figcaption>
              <span><b>{current.title}</b> · {current.format} · {current.month} 2026</span>
              <span className="lightbox__nav">
                <button onClick={() => step(-1)} aria-label="Previous graphic">←</button>
                <button onClick={() => step(1)} aria-label="Next graphic">→</button>
                <button onClick={() => setOpen(null)}>Close</button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </div>
  );
}

const Tags = ({ items }: { items: string[] }) => (
  <ul className="tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

export default function Home() {
  const calendar = useRef<HTMLDivElement>(null);
  useReveal();

  useEffect(() => {
    const parent = calendar.current!;
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    // The widget only auto-starts if it loads before the page does, so start it here.
    script.onload = () => window.Calendly?.initInlineWidget({ url: CALENDLY, parentElement: parent });
    document.body.appendChild(script);
    return () => {
      script.remove();
      parent.replaceChildren();
    };
  }, []);

  return (
    <Layout>
      <section className="hero">
        <div className="wrap hero__in">
          <div className="hero__copy">
            <p className="pill">Manufacturing · Construction · Logistics</p>
            <h1>Automation and dashboards for companies that <em>make, build and move.</em></h1>
            <p className="intro">I’m an AI and automation specialist, data engineer and industrial digital strategist. I connect your tools, build the dashboards your team checks each morning, and create accurate technical content, for manufacturing, construction and logistics teams. I build and check it myself.</p>
            <p className="partner">Your partner for <b>automation</b>, <b>data</b>, <b>content</b> and <b>AI</b>.</p>
            <div className="actions">
              <a className="btn btn--primary" href="#book">Book a 15 minute call</a>
              <a className="btn btn--outline" href="#rsg">See the client work</a>
            </div>
            <p className="note">Free call · No pitch · NDA on request</p>
          </div>
          <WorkflowCard />
        </div>
        <dl className="wrap facts">
          {d.facts.map(([value, label]) => (
            <div key={value}><dt>{value}</dt><dd>{label}</dd></div>
          ))}
        </dl>
      </section>

      <section className="trust" aria-label="Companies I have worked with">
        <p>Worked with and inside</p>
        <div className="marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {[...d.companies, ...d.companies].map((c, i) => (
                <li key={i}>
                  <a href={c.url} target="_blank" rel="noopener" tabIndex={copy || i >= d.companies.length ? -1 : 0}>
                    <img src={c.logo} alt="" width="36" height="36" />
                    {c.name}
                    {c.tag && <small>{c.tag}</small>}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <Section id="roles" label="What I do" title="Systems first, with content that explains them"
        intro="Connected tools, visible numbers and clear technical content. I cover each myself, so nothing gets lost between specialists.">
        <ul className="grid grid--4 roles" data-reveal>
          {d.roles.map(([title, text], i) => (
            <li className="card" key={title}>
              <span className="roles__n">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="who" label="Who I work with" title="The same services, shaped around your business" tone="tint"
        intro="Whether you make equipment, build property or move goods, I can automate the repeat work, connect your tools, build your dashboards and create your technical content. Take one or combine them.">
        <ul className="grid grid--3 audiences" data-reveal>
          {d.audiences.map((a) => (
            <li className="card" key={a.title}>
              <p className="site__tag">{a.tag}</p>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              <ul className="audiences__points">{a.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="services" label="Services" title="What I can take on for your team"
        intro="Choose the situation closest to yours. The panel shows what you provide and what you get back.">
        <Solutions />
      </Section>

      <Section id="more" label="Web and product systems" title="Design, integrations and automation behind the screen"
        intro="I design websites and apps together with the systems that run them: CMS, forms, data flows and automated workflows. More projects are on my Behance profile.">
        <ul className="grid grid--3 sites" data-reveal>
          {d.sites.map((s) => (
            <li className="card site" key={s.file}>
              <img src={`/assets/more/${s.file}.webp`} alt={`${s.title} website design`} width="1280" loading="lazy" />
              <div><p className="site__tag">{s.tag}</p><h3>{s.title}</h3><p>{s.text}</p></div>
            </li>
          ))}
        </ul>
        <div className="app card" data-reveal>
          <div className="app__copy">
            <p className="site__tag">Product design · Mobile app · User flows</p>
            <h3>Vegan Meal Planner app</h3>
            <p>A mobile app for planning a week of meals and building the shopping list. I mapped the user flow and data it needs (preferences, plans, lists, subscription), then designed each screen from onboarding to checkout.</p>
            <div className="actions">
              <a className="btn btn--outline btn--sm" href={d.BEHANCE_APP} target="_blank" rel="noopener">View the full case ↗</a>
              <a className="btn btn--outline btn--sm" href={d.BEHANCE} target="_blank" rel="noopener">All work on Behance ↗</a>
            </div>
          </div>
          <ul className="app__screens">
            {d.appScreens.map(([f, n]) => (
              <li key={f}><img src={`/assets/more/app-${f}.webp`} alt={`Vegan Meal Planner app screen: ${n}`} width="540" loading="lazy" /></li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="experience" label="Experience" title="Data, automation and operations" tone="tint"
        intro="Data engineering and automation today. Before that, years in data and operations, from a YC backed startup to one of Ireland’s biggest retailers.">
        <ol className="jobs">
          {d.jobs.map((job) => {
            const org = d.companies[job.org];
            return (
              <li className="card job" key={job.role} data-reveal>
                <img className="job__logo" src={org.logo} alt="" width="52" height="52" loading="lazy" />
                <div>
                  <h3>{job.role}</h3>
                  <p className="job__meta">
                    <a href={org.url} target="_blank" rel="noopener">{org.name}</a>
                    {org.tag && <small className="badge">{org.tag}</small>} · {job.when} · {job.where}
                  </p>
                  <p>{job.text}</p>
                  <Tags items={job.tools} />
                </div>
              </li>
            );
          })}
        </ol>
        <a className="btn btn--outline" href={d.LINKEDIN} target="_blank" rel="noopener">Full profile on LinkedIn</a>
      </Section>

      <Section id="rsg" label="Client work" title="Industrial content design, built on technical accuracy"
        intro={d.rsg.intro}>
        <div className="case" data-reveal>
          <ol className="case__steps">
            {d.rsg.steps.map(([title, text], i) => (
              <li key={title}><span>{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
            ))}
          </ol>
          <aside className="case__side">
            <div className="case__brand">
              <img src="/assets/logos/rsg.jpg" alt="RSG logo" width="56" height="56" />
              <p className="case__meta"><a href={d.rsg.url} target="_blank" rel="noopener">{d.rsg.name}</a><br />{d.rsg.role}<br />{d.rsg.when} · {d.rsg.where}</p>
            </div>
            <a className="btn btn--outline btn--sm case__li" href={d.RSG_LINKEDIN} target="_blank" rel="noopener">RSG on LinkedIn ↗</a>
            <h4>Topics covered</h4>
            <Tags items={d.rsg.topics} />
            <h4>Tools</h4>
            <Tags items={d.rsg.tools} />
          </aside>
        </div>
        <Gallery />
      </Section>

      <Section id="approach" label="How I work" title="A partner for automation, accuracy, content and AI" tone="dark"
        intro="I do not sell follower counts or promise leads. I take care of what I can control: systems that run reliably, numbers you can trust and content that is accurate and on time. I work like a member of your team, not a black box.">
        <ul className="grid grid--4 pillars" data-reveal>
          {d.approach.map(([title, text]) => (
            <li key={title}><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </Section>

      <Section id="process" label="Process" title="Simple from the first call to handover" center>
        <ol className="grid grid--4 steps" data-reveal>
          {d.steps.map(([title, text], i) => (
            <li key={title}>
              <span>{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" label="Skills" title="The toolkit behind the work">
        <div className="grid grid--3">
          {d.skills.map(([name, items]) => (
            <div className="card" key={name} data-reveal>
              <h3>{name}</h3>
              <Tags items={items} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="about" label="About" title="Accuracy is a process, not a hope" tone="tint">
        <div className="about" data-reveal>
          <figure>
            <img src="/facecard.jpeg" alt="Pritam Laskar" loading="lazy" />
            <figcaption>Bangkok · Remote</figcaption>
          </figure>
          <div>
            <p>I’m Pritam, an independent AI and automation specialist, data engineer and industrial digital strategist, working directly with teams in the US, UK and Europe.</p>
            <p>My background is data, automation and content, across Tesco Ireland, the United Nations, a YC backed startup and Crimson Education. That work taught me to map a process before automating it, and to check the data before anyone relies on it.</p>
            <p>Today I build workflows, integrations and dashboards, and I design technical content for industrial brands, most recently Refrigerated Solutions Group, a commercial refrigeration manufacturer. AI helps with routine work. The decisions and the checking stay with humans.</p>
            <h3>Easy to work with</h3>
            <p>Based in Bangkok and working across US, UK and European time zones. Pay in USD, EUR or GBP via PayPal, Wise or local bank transfer. Details are shared securely on your invoice.</p>
          </div>
        </div>
      </Section>

      <Section id="faq" label="Questions" title="Things teams usually ask" center>
        <div className="faq">
          {d.faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="book" label="Let’s talk" title="Too many tools, or details to get right? Let’s talk." tone="brand" center
        intro="Book a free 15 minute call. Tell me what your team repeats and what must never be wrong, and I’ll tell you honestly where I can help.">
        <div className="calendar" data-reveal>
          <div ref={calendar} className="calendar__widget" />
        </div>
      </Section>
    </Layout>
  );
}
