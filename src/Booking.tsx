import { useEffect, useRef } from 'react';

const CALENDLY = 'https://calendly.com/itspmlaskar/get-to-know-call?hide_gdpr_banner=1&primary_color=';

declare global {
  interface Window {
    Calendly?: { initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void };
  }
}

/** The inline Calendly widget, used on the home, contact and studio pricing pages. */
export default function Booking({ color = '0b5fd6' }: { color?: string }) {
  const calendar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parent = calendar.current!;
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    // The widget only auto-starts if it loads before the page does, so start it here.
    script.onload = () => window.Calendly?.initInlineWidget({ url: CALENDLY + color, parentElement: parent });
    document.body.appendChild(script);
    return () => {
      script.remove();
      parent.replaceChildren();
    };
  }, [color]);

  return (
    <div className="calendar">
      <div ref={calendar} className="calendar__widget" />
    </div>
  );
}
