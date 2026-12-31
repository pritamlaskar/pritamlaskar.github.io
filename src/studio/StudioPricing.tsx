import Booking from '../Booking';
import { Bar, Foot } from './Studio';

export default function StudioPricing() {
  return (
    <>
      <Bar base="/scranton-animation-lab/" />
      <main className="s-section s-price" id="book">
        <div className="s-wrap">
          <p className="s-label">Pricing</p>
          <h1>Let’s discuss your project.</h1>
          <p className="s-intro">The price depends on the subject, length and number of videos. Pick a time for a free 15 minute call.</p>
          <Booking color="07182a" />
        </div>
      </main>
      <Foot />
    </>
  );
}
