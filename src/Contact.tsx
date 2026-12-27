import Layout from './Layout';
import Booking from './Booking';
import { BEHANCE, LINKEDIN } from './data';

const EMAIL = 'itspmlaskar@gmail.com';

const offices = [
  { city: 'Bangkok, Thailand', lines: ['39 Si Lom Rd, Si Lom', 'Bangkok 10500, Thailand'] },
  { city: 'Bengaluru, India', lines: ['Green Glen Layout, Bellandur', 'Bengaluru 560103, India'] },
];

export default function Contact() {
  return (
    <Layout base="/">
      <section className="contact">
        <div className="wrap">
          <p className="pill">Contact</p>
          <h1>Let’s talk about your project.</h1>
          <p className="contact__intro">Email me, connect on LinkedIn or see my design work on Behance. You can also book a free 15 minute call.</p>
          <div className="actions">
            <a className="btn btn--primary" href={`mailto:${EMAIL}`}>Email me</a>
            <a className="btn btn--outline" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn ↗</a>
            <a className="btn btn--outline" href={BEHANCE} target="_blank" rel="noopener">Behance ↗</a>
          </div>
          <p className="contact__mail"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <div className="contact__book" id="call">
            <h2>Book a free 15 minute call</h2>
            <Booking />
          </div>
          <ul className="grid grid--2 contact__offices">
            {offices.map((o) => {
              const query = encodeURIComponent(o.lines.join(', '));
              return (
                <li className="card" key={o.city}>
                  <h2>{o.city}</h2>
                  <address>{o.lines.map((l) => <span key={l}>{l}</span>)}</address>
                  <iframe title={`Map of ${o.city}`} src={`https://www.google.com/maps?q=${query}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
                  <a href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener">Open in Google Maps ↗</a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </Layout>
  );
}
