import Layout from './Layout';

const terms: [string, string][] = [
  ['Who these terms cover', 'These terms apply to this website and to freelance services provided by Pritam Laskar, an independent specialist in AI and automation, data engineering and industrial content. A written proposal, statement of work or contract agreed with you takes priority over these terms where they differ.'],
  ['Services and scope', 'The scope, deliverables, timeline and price of each project are agreed in writing before work starts. Changes to the scope are agreed in writing, and may change the price and timeline.'],
  ['Your responsibilities', 'You provide accurate information, the access needed for the work and timely feedback. You confirm that you have the right to share any data, files, brand assets and system access you give me. Delays in these may move the delivery dates.'],
  ['Fees and payment', 'Fees, currency, deposits, milestones and due dates are set out in the proposal or invoice. Bank charges and applicable taxes are borne as stated there. I may pause work while an undisputed invoice is overdue.'],
  ['Review and acceptance', 'Please check deliverables when you receive them and report problems within 14 days, unless the proposal states another period. You are responsible for final approval of technical claims, figures and published content.'],
  ['Cancelling a project', 'Either side may end a project by written notice; email is enough. You pay for completed milestones and for work done and costs committed on the current milestone up to the cancellation date, never more than that milestone’s value. You receive the work you have paid for.'],
  ['Cancelling maintenance and retainers', 'You may cancel a maintenance request free of charge before work on it starts. Either side may end a monthly retainer with 30 days’ written notice, and fees for the notice period remain payable.'],
  ['Refunds', 'Payments for work not yet started are refunded. Completed and accepted milestones, maintenance work already carried out and retainer months already started are not refundable, except where the law requires or I have not delivered what was agreed. If I cannot resolve a maintenance request, its fee is refunded. If a deliverable does not match the agreed scope, I will first correct it; if I cannot, I will refund the part of the fee that relates to it. Third-party costs already paid to providers follow their own refund rules.'],
  ['Requesting a refund', 'Email itspmlaskar@gmail.com with your name, the invoice and the reason. Approved refunds are paid to the original payment method within 14 days.'],
  ['Consumer rights', 'My services are intended for businesses. If you are a consumer in the EU, EEA or UK, you have 14 days from agreeing a contract to withdraw without giving a reason. If you ask me to start within that period, you pay for the work done up to withdrawal, and the right ends once the service is fully performed with your agreement. Nothing in these terms limits any right you have under mandatory law where you live.'],
  ['Ownership', 'Once paid in full, you own the final deliverables created specifically for you. You keep ownership of your codebase, platforms, content, APIs and other software. After final handover, you may revoke any API tokens or keys, login credentials and other access I used while working on the project. For scheduled maintenance and service, please create temporary credentials.'],
  ['Confidentiality and data', 'Each side keeps the other’s non-public information confidential. I use your data and access only for the agreed work. I am happy to sign a separate NDA.'],
  ['Third-party services and AI', 'Projects may depend on services such as cloud platforms, APIs, automation tools and AI models. Their availability, pricing and terms are set by their providers, and I am not responsible for their outages or changes. AI-assisted output is reviewed, but should be checked by you before you rely on it.'],
  ['Portfolio use', 'I will not show your work or name you as a client if it is confidential or if you ask me not to.'],
  ['Warranties and liability', 'I carry out work with reasonable skill and care, but cannot promise uninterrupted systems or particular business results. To the extent the law allows, I am not liable for indirect or consequential loss, and my total liability for a project is limited to the fees you paid for it. Nothing limits liability that cannot be limited by law, such as for fraud, wilful misconduct, or death or personal injury caused by negligence.'],
  ['Data protection', 'Personal data is handled as described in the Privacy Policy. Where I process personal data on your behalf, I do so only on your instructions, and we can sign a data processing agreement.'],
  ['Events outside our control', 'Neither side is liable for delay caused by events beyond its reasonable control, such as outages, natural disasters, strikes or government action. Payment for work already done remains due.'],
  ['Independent contractor and general', 'I work as an independent contractor, not your employee, partner or agent. If any part of these terms is unenforceable, the rest still applies. Not enforcing a right does not waive it. Neither side may transfer the contract without the other’s consent.'],
  ['Using this website', 'The content of this website is for general information and may change. Please do not copy it or the client work shown here without permission. Links to other sites are outside my control.'],
  ['Governing law and disputes', 'I am based in both Thailand and India, so these terms are governed by the laws of either Thailand or India. Your proposal or contract states which applies. We will first try to resolve any dispute by discussion.'],
  ['Changes to these terms', 'I may update these terms; the version agreed at the start of a project continues to apply to it. Questions can be sent to itspmlaskar@gmail.com.'],
];

export default function Terms() {
  return (
    <Layout base="/">
      <div className="policy">
        <section className="pol-hero">
          <div className="wrap">
            <p className="eyebrow">Terms and Conditions</p>
            <h1>Clear terms for <em>working together.</em></h1>
            <p className="lede">How freelance work is scoped, paid for, delivered, owned, cancelled and refunded, in plain language.</p>
            <p className="fine">Effective 23 December 2026 · Last updated 25 December 2026</p>
          </div>
        </section>
        <section className="pol">
          <div className="wrap terms">
            {terms.map(([title, text], i) => (
              <section key={title}>
                <h2>{i + 1}. {title}</h2>
                <p>{text}</p>
              </section>
            ))}
            <section className="terms__contact">
              <h2>{terms.length + 1}. Contact</h2>
              <p><b>Pritam Laskar</b></p>
              <address><b>Thailand:</b><br />39 Si Lom Rd, Si Lom<br />Bangkok 10500, Thailand</address>
              <address><b>India:</b><br />Green Glen Layout, Bellandur<br />Bengaluru 560103, India</address>
              <p><a href="mailto:itspmlaskar@gmail.com">itspmlaskar@gmail.com</a></p>
            </section>
          </div>
        </section>
      </div>
    </Layout>
  );
}
