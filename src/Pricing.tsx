import Layout from './Layout';

const plans = [
  { tag: 'Build', title: 'Project-based pricing', price: 'Quoted per project', unit: 'fixed price agreed before work starts',
    text: 'For integrations, dashboards, automations, websites and content projects. The price depends on what you need built.',
    points: ['Scope and deliverables', 'Tech stack and integrations', 'Data volume and complexity', 'Timeline', 'Unlimited iterations and alignment within the agreed scope'],
    cta: 'Get a project quote' },
  { tag: 'Maintain', title: 'Scheduled maintenance', price: '$22', unit: 'fixed, per request',
    text: 'For work already live that needs a fix or a hand. One request covers one issue or task, with a time agreed when you send it.',
    points: ['Bug fixes', 'Ad-hoc support and questions', 'API token and key rotation', 'Small changes and configuration updates', 'Checking that integrations and scheduled jobs still run', 'Larger new work is quoted as a project'],
    cta: 'Ask about maintenance' },
  { tag: 'Monthly retainer', title: 'Tech Ops Partner', price: 'From $575', unit: 'per month, depending on your systems and priorities',
    text: 'For teams who want someone looking after their technology and thinking ahead, not only fixing what breaks.',
    points: ['Scheduled maintenance included at no extra cost', 'Unlimited bug fixes', 'Unlimited ad-hoc tasks and support', 'API token and key rotation', 'Proactive monitoring', 'Daily tech update reports', 'Brainstorming and planning support', 'Tech lifecycle management: reviewing, improving and retiring tools', 'Trying new technology where it earns its place', 'A running list of improvements, ranked by value'],
    cta: 'Discuss a retainer' },
];

export default function Pricing() {
  return (
    <Layout base="/">
      <div className="policy">
        <section className="pol-hero">
          <div className="wrap">
            <p className="eyebrow">Pricing</p>
            <h1>Priced around the work, <em>not the clock.</em></h1>
            <p className="lede">Three ways to work together: a project to build something, a fixed fee to keep it running, or a monthly partnership to keep improving it.</p>
          </div>
        </section>
        <section className="pol">
          <div className="wrap">
            <ul className="grid plans">
              {plans.map((p) => (
                <li className="card" key={p.title}>
                  <p className="site__tag">{p.tag}</p>
                  <h2>{p.title}</h2>
                  <p className="plans__price"><b>{p.price}</b><span>{p.unit}</span></p>
                  <p>{p.text}</p>
                  <ul className="audiences__points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                  <a className="btn btn--outline" href="/#book">{p.cta}</a>
                </li>
              ))}
            </ul>
            <div className="rate">
              <p className="rate__figure"><span>Base rate</span><b>$17<small>/hour</small></b></p>
              <p>While my base rate is $17 an hour, I don’t charge by the hour, because I offer unlimited iterations and alignment based on the project. You pay for the agreed result, not for the time it takes to get it right.</p>
            </div>
            <p className="fine">Prices are in US dollars. Third-party costs such as software subscriptions, hosting and API usage are paid by you. See the <a href="/terms.html">Terms</a>.</p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
