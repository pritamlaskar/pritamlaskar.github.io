import { useEffect, useRef, useState, type ReactNode } from 'react';
import Layout from './Layout';
import * as d from './data';
import { useReveal } from './useReveal';

const CALENDLY = 'https://calendly.com/itspmlaskar/get-to-know-call?hide_gdpr_banner=1&primary_color=6d28d9';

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

const flow = [
  ['Work comes in', 'An email, form, file or order'],
  ['Details are organised', 'Checked and filed in the right place'],
  ['The next step happens', 'A reply, update, report or task'],
  ['Your team is kept informed', 'People step in only where needed'],
];

function Workflow() {
  return (
    <div className="flow" aria-label="How an automated workflow runs">
      <div className="flow__bar">
        <span>How it works for you</span>
        <span className="flow__live">Running</span>
      </div>
      <ol>
        {flow.map(([title, detail], i) => (
          <li key={title} style={{ animationDelay: `${i * 1.5}s` }}>
            <span className="flow__dot" style={{ animationDelay: `${i * 1.5}s` }}>✓</span>
            <div><strong>{title}</strong><small>{detail}</small></div>
          </li>
        ))}
      </ol>
      <p className="flow__foot">Built around the tools you already use.</p>
    </div>
  );
}

function Solutions() {
  const [active, setActive] = useState(0);
  const s = d.services[active];
  return (
    <div className="lab" data-reveal>
      <div className="lab__list" role="tablist" aria-label="Problems I solve">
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
            <li className="lab__colh">Today</li>
            {s.ins.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <div className="lab__link" aria-hidden="true"><i /><span>Automation</span><i /></div>
          <ul className="lab__col lab__col--out">
            <li className="lab__colh">With my system</li>
            {s.outs.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <p className="lab__tools">{s.tools}</p>
      </div>
    </div>
  );
}

const Tags = ({ items }: { items: string[] }) => (
  <ul className="tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

const Records = ({ items }: { items: string[][] }) => (
  <ul className="records">
    {items.map(([title, text, when]) => (
      <li key={title}>
        <div><h4>{title}</h4><p>{text}</p></div>
        <span>{when}</span>
      </li>
    ))}
  </ul>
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
            <p className="pill">Automation &amp; AI for growing businesses</p>
            <h1>I use AI and automation to take <em>repetitive work</em> off your team.</h1>
            <p className="intro">Leads followed up, reports sent, data kept clean, all running on their own. Built for growing businesses, with no technical knowledge needed on your side.</p>
            <div className="actions">
              <a className="btn btn--primary" href="#book">Find what I can automate for you</a>
              <a className="btn btn--outline" href="#services">See what I fix</a>
            </div>
            <p className="note">Free 15 minute call · No pitch · No pressure</p>
          </div>
          <Workflow />
        </div>
        <dl className="wrap facts">
          {d.facts.map(([value, label]) => (
            <div key={value}><dt>{value}</dt><dd>{label}</dd></div>
          ))}
        </dl>
      </section>

      <section className="trust" aria-label="Companies I have worked inside">
        <p>I’ve worked inside</p>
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

      <Section id="services" label="What I fix" title="Pick your headache. See it get fixed."
        intro="Choose a problem you recognise. The panel shows what I would build, in plain terms.">
        <Solutions />
      </Section>

      <Section id="monday" label="A typical Monday" title="The same week, with the busywork removed" tone="dark" center>
        <div className="compare" data-reveal>
          <div>
            <h3>Before</h3>
            <ul className="list list--muted">{d.before.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="compare__after">
            <h3>After</h3>
            <ul className="list list--check">{d.after.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
        <p className="compare__foot">Your team spends its time on the work only people can do.</p>
      </Section>

      <Section id="process" label="How it works" title="Simple from the first call to the final handover" center>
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

      <Section id="experience" label="Experience" title="I’ve done this inside real businesses" tone="tint"
        intro="Over three years in data, automation and operations, from a YC backed startup to one of Ireland’s biggest retailers. Scholarship recipient at University College Dublin, Ireland.">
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

      <Section id="clients" label="Past clients" title="Brands I’ve worked with">
        <article className="card job" data-reveal>
          <img className="job__logo" src={d.client.logo} alt="" width="52" height="52" loading="lazy" />
          <div>
            <h3>{d.client.role}</h3>
            <p className="job__meta">
              <a href={d.client.url} target="_blank" rel="noopener">{d.client.name}</a> · {d.client.when} · {d.client.where}
            </p>
            <p>{d.client.text}</p>
            <Tags items={d.client.tools} />
          </div>
        </article>
      </Section>

      <Section id="skills" label="Skills & background" title="A full stack, built around your tools">
        <div className="grid grid--3">
          {d.skills.map(([name, items]) => (
            <div className="card" key={name} data-reveal>
              <h3>{name}</h3>
              <Tags items={items} />
            </div>
          ))}
        </div>
        <div className="grid grid--2 background">
          <div><h3>Education</h3><Records items={d.education} /></div>
          <div><h3>Certifications &amp; projects</h3><Records items={d.certifications} /></div>
        </div>
      </Section>

      <Section id="about" label="My story" title="The best teams are human plus machine" tone="tint">
        <div className="about" data-reveal>
          <figure>
            <img src="/facecard.jpeg" alt="Pritam Laskar" loading="lazy" />
            <figcaption>Bangkok · Remote</figcaption>
          </figure>
          <div>
            <p>I’m Pritam. I started out as the person who noticed how much of a team’s week disappears into tasks a machine could do. Then AI arrived and everything changed. Suddenly the machine could read, write, sort and decide, not just repeat.</p>
            <p>So I went deep. Working in data and operations at Tesco Ireland, Centra, the United Nations and a YC backed startup taught me how work really flows. Building with n8n, Python and Replit taught me what AI is brilliant at, and where it still needs a human.</p>
            <p>My belief is simple. Automation and AI should not replace people, they should multiply them. Take away the copy paste, the chasing and the checking, and your team gets back to judgement, creativity and relationships, the things humans do best.</p>
            <p>I studied Information Systems at University College Dublin on a scholarship, and I’m still exploring. Every month there is a new model or tool that lets a small team reach like a big one, and I love finding where it genuinely helps.</p>
            <h3>Easy to work with</h3>
            <p>Based in Bangkok and working across US, UK and European time zones. Pay in USD, EUR or GBP via PayPal, Wise or local bank transfer. Details are shared securely on your invoice.</p>
          </div>
        </div>
      </Section>

      <Section id="design" label="UI/UX × automation" title="Where design meets systems thinking"
        intro="Automation only works when people can actually use it. I understand the problem, design a clear experience, then automate the engine behind it, so the solution fits how your team really works.">
        <div className="screens" data-reveal tabIndex={0} aria-label="UI/UX case study screens, scroll horizontally">
          {d.screens.map(([file, name]) => (
            <figure key={file}>
              <img src={`/assets/ui-ux/${file}.jpg`} alt={`Vegan Meal Planner app screen: ${name}`} loading="lazy" />
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
        <p className="note">Case study: a vegan meal planner app, from onboarding to subscription.</p>
      </Section>

      <Section id="faq" label="Questions" title="Things owners usually ask" tone="tint" center>
        <div className="faq">
          {d.faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="book" label="Let’s talk" title="Not sure what to automate? Let’s find out." tone="brand" center
        intro="Book a free 15 minute call. Tell me how your week looks today and I’ll tell you honestly where a system could give you time back.">
        <div className="calendar" data-reveal>
          <div ref={calendar} className="calendar__widget" />
        </div>
      </Section>
    </Layout>
  );
}
