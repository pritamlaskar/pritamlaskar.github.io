export const LINKEDIN = 'https://www.linkedin.com/in/pritamlaskar/';

export const facts = [
  ['HVAC & refrigeration', 'my focus'],
  ['70+ graphics', 'for RSG, September to December 2026'],
  ['US · UK · EU', 'timezone overlap'],
];

export const roles = [
  ['Industrial graphic designer', 'Carousels, spec cards, diagrams and before and after graphics that make a technical product easy to read.'],
  ['Prompt engineer', 'A master prompt system that keeps AI assisted graphics on brand, consistent and repeatable, whoever runs it.'],
  ['Automation specialist', 'Content calendars, approvals, asset libraries and reporting that run without anyone chasing.'],
  ['AI & digital strategy', 'Where AI helps, where a person must decide, and a content plan built on accuracy.'],
];

export const checks = [
  ['Model names and numbers', 'Match the spec sheet'],
  ['Units and ratings', 'Consistent, converted correctly'],
  ['Terminology', 'Your approved terms only'],
  ['Brand and layout', 'Colours, type, logo clearance'],
  ['Technical sign off', 'Approved by your team'],
];

export const risks = [
  ['Buyers read the numbers', 'Engineers, contractors and distributors check ratings, units and model names. One wrong figure costs the trust of the whole brand.'],
  ['AI is fast, and confidently wrong', 'Generated graphics can mix units, mislabel parts or invent details. Unchecked, they look polished and say the wrong thing.'],
  ['Review should not be a bottleneck', 'Engineers are busy. A good process hands them a short, clear checklist, not a pile of rework.'],
];

/** Illustrative spec card for the accuracy demo. Not a real product. */
export const demoRows = [
  { label: 'Model', draft: 'XR-42A', fixed: 'XR-24A', note: 'Digits transposed against the spec sheet' },
  { label: 'Temperature range', draft: '−10 °C to 35 °F', fixed: '−10 °F to 35 °F', note: 'Mixed units in one range' },
  { label: 'Refrigerant', draft: 'Cooling gas', fixed: 'R-290', note: 'Engineering name, not a generic term' },
  { label: 'Electrical', draft: '155 V / 60 Hz', fixed: '115 V / 60 Hz', note: 'Typo against the nameplate' },
];

export const companies = [
  { name: 'RSG', url: 'https://refsg.com/', logo: '/assets/logos/rsg.jpg', tag: 'Refrigeration manufacturer' },
  { name: 'Crimson Education', url: 'https://www.crimsoneducation.org/', logo: '/assets/logos/crimson.jpg', tag: 'Unicorn' },
  { name: 'Weekday', url: 'https://www.weekday.works/', logo: '/assets/logos/weekday.jpg', tag: 'YC W21' },
  { name: 'Tesco Ireland', url: 'https://www.tesco.ie/', logo: '/assets/logos/tesco.jpg' },
  { name: 'Centra', url: 'http://centra.ie/', logo: '/assets/logos/centra.jpg' },
  { name: 'United Nations Volunteers', url: 'https://www.unv.org/', logo: '/assets/logos/unv.svg' },
];

export const services = [
  { problem: 'We need accurate posts, every month', title: 'Technical graphics people read at a glance',
    text: 'Carousels, spec cards, before and after images, diagrams and product explainers, designed for LinkedIn, Instagram and Facebook in your brand.',
    tools: 'Adobe · Canva · Figma', ins: ['Spec sheets', 'Manuals and CAD', 'Product photos'], outs: ['Carousels', 'Spec cards', 'Diagrams'] },
  { problem: 'Our AI graphics never look like ours', title: 'A master prompt system for your brand',
    text: 'One documented system for style, layout, terminology and rules, so every AI assisted graphic lands on brand, whoever produces it.',
    tools: 'Claude · OpenAI Image · Google Nano Banana', ins: ['Brand guide', 'Approved terms', 'Past posts'], outs: ['Locked style', 'Reusable prompts', 'Consistent output'] },
  { problem: 'We cannot risk a wrong spec on social', title: 'Every graphic checked against your sources',
    text: 'A research brief per topic, a pre publish checklist for units, ratings, model names and claims, and a clear sign off from your engineer or product team.',
    tools: 'Research briefs · checklists · sign off log', ins: ['Research brief', 'Draft graphic', 'Your documents'], outs: ['Checklist passed', 'Sign off recorded', 'Nothing guessed'] },
  { problem: 'Content planning is manual and slow', title: 'A content process that runs itself',
    text: 'Calendars, approvals, reminders, a shared asset library for distributors and dealers, and reporting, connected to the tools you already use.',
    tools: 'n8n · Make · Zapier · Python', ins: ['Topic list', 'Approvals', 'Asset folders'], outs: ['Monthly calendar', 'Reminders sent', 'Library kept tidy'] },
  { problem: 'We do not know where AI fits', title: 'A clear plan for content, AI and your digital presence',
    text: 'What to publish and why, where AI genuinely helps, where a person must decide, and how to keep the message consistent across LinkedIn, your website and sales material.',
    tools: 'Strategy · process mapping · documentation', ins: ['Audience', 'Product lines', 'Current channels'], outs: ['Content pillars', 'Rules for AI use', 'A written roadmap'] },
];

export const rsg = {
  name: 'Refrigerated Solutions Group (RSG)',
  url: 'https://refsg.com/',
  role: 'Digital Content & Strategy',
  where: 'Remote · Freelance',
  when: 'Aug 2026 to Dec 2026',
  intro: 'RSG is a commercial refrigeration manufacturer with several walk-in and refrigeration product lines. I built and run a repeatable, AI assisted content engine for them: every topic researched, every graphic designed on brand and checked before it goes out.',
  steps: [
    ['Research first', 'A sourced research brief for every topic before any design starts.'],
    ['One master prompt system', 'Style, layout and terminology locked in one system, so every graphic stays on brand.'],
    ['Designed and produced', 'Carousels, before and after images, spec cards and diagrams, ready for each platform.'],
    ['Checked, then shipped', 'Each graphic is checked against the brief and RSG’s own materials before it is published. A new set every month.'],
  ],
  topics: ['Refrigerant transition', 'Controlled environment rooms', 'Retrofit kits', 'Remote monitoring', 'NAFEM 2027'],
  tools: ['Prompt Engineering', 'Canva', 'Google Nano Banana', 'OpenAI Image 2.0', 'Adobe', 'Claude Code'],
};

export const months = ['All', 'September', 'October', 'November', 'December'];

export const shots = [
  { file: 'sep-deadline-timeline', month: 'September', format: 'Timeline', title: 'The major deadline is no longer 2026',
    alt: 'Social graphic titled “The major deadline is no longer 2026”, with a timeline of refrigerant rule dates from 2025 to 2032 beside a photo of a walk-in cooler.' },
  { file: 'sep-compliant-comparison', month: 'September', format: 'Comparison', title: 'From non-compliant to compliant',
    alt: 'Comparison card “From non-compliant to compliant” setting three RSG refrigeration systems side by side by refrigerant and global warming potential.' },
  { file: 'sep-size-for-operation', month: 'September', format: 'Diagram', title: 'Size for the operation, not just the box',
    alt: 'Top-down diagram of a walk-in cooler labelling usable interior, door clearance and evaporator housing, titled “Size for the operation, not just the box”.' },
  { file: 'sep-choose-refrigerant', month: 'September', format: 'Decision path', title: 'Choose the right refrigerant',
    alt: 'Decision path graphic “Choose the right refrigerant” with five steps from regulations to long term fit, and three refrigerant options.' },
  { file: 'oct-one-law-three-refrigerants', month: 'October', format: 'Explainer', title: 'One law. Three refrigerants.',
    alt: 'Explainer “One law. Three refrigerants.” on how the AIM Act phases down HFCs, with a row of icons for each option.' },
  { file: 'oct-a2l-decoded', month: 'October', format: 'Explainer', title: 'A2L, decoded',
    alt: 'Explainer “A2L, decoded.” describing the ASHRAE safety classification behind RSG’s remote refrigeration systems.' },
  { file: 'oct-control-vs-uniformity', month: 'October', format: 'Explainer', title: 'Control and uniformity: two different measurements',
    alt: 'Card “Control and uniformity: two different measurements” for controlled environment rooms, with four icons and a call to specify both separately.' },
  { file: 'oct-room-to-record', month: 'October', format: 'Product feature', title: 'From room to record',
    alt: 'Graphic “From room to record” showing a person using a tablet monitoring app for a refrigerated room, with four feature icons.' },
  { file: 'oct-cost-you-cannot-see', month: 'October', format: 'Visual concept', title: 'The cost you cannot see',
    alt: 'Thermal style render of a walk-in cooler with heat loss glowing red, titled “The cost you cannot see”, about poor insulation draining energy.' },
  { file: 'nov-retrofit-keep-the-box', month: 'November', format: 'Product', title: 'Keep the box and swap the system',
    alt: 'Product graphic “Keep the box and swap the system” showing the Capsule Pak ECO Retrofit Kit above a walk-in ceiling.' },
  { file: 'nov-retrofit-half-the-energy', month: 'November', format: 'Product', title: 'Reduce your energy usage by half',
    alt: 'Product graphic “Reduce your energy usage by half” for the Capsule Pak ECO Retrofit Kit, with four benefit icons and a footnote.' },
  { file: 'dec-nafem-80-years', month: 'December', format: 'Event', title: '80 years of building cold',
    alt: 'Event graphic marking the 80th anniversary of Norlake ahead of The NAFEM Show 2027, with three icons for panel, refrigeration and plants.' },
  { file: 'dec-nafem-walk-in-family', month: 'December', format: 'Product line', title: 'Which Norlake walk-in fits your project?',
    alt: 'Graphic “Which Norlake walk-in fits your project?” showing four walk-in product families: Kold Locker, Fast-Trak, Fineline and Ready-Bilt.' },
  { file: 'dec-nafem-keep-the-box', month: 'December', format: 'Aftermarket', title: 'Keep the box. Replace the refrigeration.',
    alt: 'Aftermarket graphic “Keep the box. Replace the refrigeration.” about the Capsule Pak ECO Retrofit Kit.' },
];

export const approach = [
  ['Content', 'What you publish is clear, consistent and on brand, every time.'],
  ['Accuracy', 'Numbers, units and claims are checked against your sources before anything ships.'],
  ['Digital strategy', 'A written plan for what to say, where, and why, built on your products.'],
  ['AI', 'Used where it saves time, with a person checking what matters.'],
];

export const steps = [
  ['A free call', 'You tell me what you publish today, who reads it and what must never be wrong. I tell you honestly what I can take on.'],
  ['Sources and style', 'I gather your spec sheets, brand guide, approved terminology and past posts, and we agree the review checklist.'],
  ['Build the system', 'Templates, a master prompt system and an approval flow, tested on a small first batch that you review.'],
  ['A monthly run', 'A checked set of graphics each month, a record of sources, and notes for your team so it keeps working.'],
];

export const jobs = [
  { role: 'Digital Content & Strategy', org: 0, when: 'Aug 2026 to Dec 2026', where: 'Remote · Freelance',
    text: 'Built and run a repeatable, AI assisted content engine for a commercial refrigeration manufacturer: sourced research for each topic, a master design prompt system that keeps every graphic on brand, and a monthly run of carousels, before and after images, spec cards and diagrams.',
    tools: ['Prompt Engineering', 'Canva', 'Google Nano Banana', 'OpenAI Image 2.0', 'Adobe', 'Claude Code'] },
  { role: 'Data & Automation Engineer', org: 1, when: 'Jul 2026 to Present', where: 'Remote · Shanghai, China',
    text: 'Build and maintain automated data workflows that collect, check and report on information for the team. Run quality checks on operational data to catch and fix inconsistencies, and work with product teams to turn requirements into repeatable processes and dashboards.',
    tools: ['n8n', 'SQL', 'Python', 'Claude Code', 'Contentful', 'Algolia', 'Snowflake', 'Replit', 'Salesforce', 'React', 'TypeScript', 'JavaScript', 'CSS'] },
  { role: 'Founder’s Office, Data Operations', org: 2, when: 'Jan 2025 to Jul 2026', where: 'Remote · San Francisco, United States',
    text: 'Worked directly with the founders to design how data flows in, gets checked and gets reported, with clear quality rules, access control and regular backups. Defined structured data setups and reporting standards so product and operations teams could rely on the numbers.',
    tools: ['Airtable', 'Python', 'JavaScript', 'Claude Code'] },
  { role: 'Tech Support Specialist', org: 3, when: 'Dec 2023 to Dec 2024', where: 'On-site · Dublin, Ireland',
    text: 'Reviewed large volumes of operational and inventory data, flagging errors and inconsistencies against quality standards. Worked with IT and operations teams to fix data problems and keep information accurate and available.',
    tools: ['Excel', 'Python', 'JavaScript', 'Power BI'] },
  { role: 'Business Operations Specialist', org: 4, when: 'Sep 2023 to Nov 2023', where: 'On-site · Dublin, Ireland',
    text: 'Produced regular reports on stock levels, sales performance and operational issues, and worked with senior leadership to keep data and daily workflows accurate and consistent.',
    tools: ['Excel', 'Reporting', 'Canva', 'Power BI'] },
  { role: 'Project Support, Data & Digital Strategy', org: 5, when: 'Jun 2020 to Feb 2021', where: 'Remote · Yaoundé, Cameroon',
    text: 'Collected, cleaned and managed data for digital strategy projects, prepared summaries and visual reports for stakeholders, and wrote step by step procedures for managing data with clear quality standards.',
    tools: ['Excel', 'Canva', 'Documentation'] },
];

export const skills: [string, string[]][] = [
  ['Industrial graphic design', ['Adobe Creative Cloud', 'Canva', 'Figma', 'Carousels', 'Spec cards', 'Diagrams and infographics', 'Before and after images', 'Brand systems']],
  ['Prompt engineering', ['Master prompt systems', 'Claude', 'OpenAI Image 2.0', 'Google Nano Banana', 'Gemini', 'Claude Code']],
  ['Automation', ['n8n', 'Make', 'Zapier', 'Python', 'REST APIs', 'Webhooks', 'Airtable', 'Git/GitHub']],
  ['AI & digital strategy', ['Content strategy', 'LinkedIn content', 'AI usage rules', 'Process mapping', 'Documentation', 'Contentful', 'WordPress']],
  ['Data and reporting', ['SQL', 'Snowflake', 'Power BI', 'Tableau', 'Databricks', 'Algolia']],
  ['Motion and video', ['Remotion', 'Kling', 'Runway', 'ElevenLabs']],
];

export const education = [
  ['University College Dublin', 'Master’s, Information Systems. Scholarship recipient.', '2023 to 2024'],
  ['All India Management Association', 'Associate’s degree, Data Analytics.', '2022 to 2023'],
  ['Manipal University Jaipur', 'Bachelor’s degree, Business.', '2019 to 2022'],
];

export const certifications = [
  ['Data Visualization with Tableau', 'University of California, Davis.', '2022'],
  ['Strategy Consulting Virtual Experience', 'Boston Consulting Group (BCG).', '2020'],
];

export const faqs = [
  ['Do you need to understand our products first?', 'I learn from your documents: spec sheets, manuals, brand guide and past posts. I do not pretend to be your engineer, so a person on your side signs off technical claims. My job is to make that review short and clear.'],
  ['Will AI made graphics have mistakes?', 'Sometimes. AI can mix units, mislabel parts or invent details. That is why every graphic goes through a checklist against your sources, and anything technical is approved by your team before it is published.'],
  ['Which industries do you work in?', 'HVAC, commercial and industrial refrigeration, and related industrial firms: manufacturers, distributors and service businesses.'],
  ['Which platforms do you design for?', 'LinkedIn, Instagram and Facebook, plus presentations and sales material, built in each platform’s formats.'],
  ['Are you an agency?', 'No. I am an independent specialist, so you work directly with the person who designs and builds your system. I do not sell follower counts or guaranteed leads. I focus on accurate, consistent, on brand content and a process that keeps it that way.'],
  ['What happens after it is built?', 'You get written instructions, the prompt system and templates, and a walkthrough for your team, so it does not depend on me being around.'],
  ['Is our product information safe?', 'I use only the access you give me, keep backups and follow clear data handling rules. I am happy to sign an NDA before you share unreleased product details.'],
  ['How long does it take?', 'After the first call I send the scope and timeline in writing. A first batch is quick to review, so you can judge the quality before committing to a monthly run.'],
];
