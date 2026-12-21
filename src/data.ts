export const LINKEDIN = 'https://www.linkedin.com/in/pritamlaskar/';
export const BEHANCE = 'https://www.behance.net/pritamlaskar2';
export const BEHANCE_APP = 'https://www.behance.net/gallery/257583617/Vegan-Meal-Planner-App-UIUX-Design';
export const RSG_LINKEDIN = 'https://www.linkedin.com/company/refsg/home/';

export const facts = [
  ['HVAC & refrigeration', 'my focus'],
  ['60+ graphics', 'for RSG, September to November 2026'],
  ['US · UK · EU', 'timezone overlap'],
];

export const roles = [
  ['Industrial graphic designer', 'Carousels, spec cards, diagrams and before and after graphics, designed by hand to make a technical product easy to read.'],
  ['Prompt engineer', 'A documented prompt system for the drafting stage, so routine work stays consistent. I always review and finish the result myself.'],
  ['Automation specialist', 'Content calendars, approvals, asset libraries and reporting that run without anyone chasing.'],
  ['AI & digital strategy', 'A plain plan for what to publish, where tools can help, and where a person must decide.'],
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
  ['Tools are fast, I stay accountable', 'Software can mix units or mislabel parts and still look polished. I read every graphic against your documents before it goes out.'],
  ['Your engineers stay in control', 'Engineers are busy. I ask short, specific questions and hand back a clear checklist to approve, not a pile of rework.'],
];

/** Illustrative spec card for the accuracy demo. Not a real product. */

export const companies = [
  { name: 'RSG', url: 'https://refsg.com/', logo: '/assets/logos/rsg.jpg', tag: 'Refrigeration manufacturer' },
  { name: 'Crimson Education', url: 'https://www.crimsoneducation.org/', logo: '/assets/logos/crimson.jpg', tag: 'Unicorn' },
  { name: 'Weekday', url: 'https://www.weekday.works/', logo: '/assets/logos/weekday.jpg', tag: 'YC W21' },
  { name: 'Tesco Ireland', url: 'https://www.tesco.ie/', logo: '/assets/logos/tesco.jpg' },
  { name: 'United Nations Volunteers', url: 'https://www.unv.org/', logo: '/assets/logos/unv.svg' },
];

export const services = [
  { problem: 'We need accurate posts, every month', title: 'Technical graphics people read at a glance',
    text: 'Carousels, spec cards, before and after images, diagrams and product explainers, designed for LinkedIn, Instagram and Facebook in your brand.',
    tools: 'Adobe · Canva · Figma', ins: ['Spec sheets', 'Manuals and CAD', 'Product photos'], outs: ['Carousels', 'Spec cards', 'Diagrams'] },
  { problem: 'Our content looks different every time', title: 'A brand system you can reuse',
    text: 'One documented system for style, layout, terminology and rules. Where AI is used, it only drafts inside that system, and a designer finishes and checks the result.',
    tools: 'Claude · OpenAI Image · Google Nano Banana', ins: ['Brand guide', 'Approved terms', 'Past posts'], outs: ['Locked style', 'Reusable prompts', 'Consistent output'] },
  { problem: 'We cannot risk a wrong spec on social', title: 'Every graphic checked against your sources',
    text: 'A research brief per topic, a pre publish checklist for units, ratings, model names and claims, and a clear sign off from your engineer or product team.',
    tools: 'Research briefs · checklists · sign off log', ins: ['Research brief', 'Draft graphic', 'Your documents'], outs: ['Checklist passed', 'Sign off recorded', 'Nothing guessed'] },
  { problem: 'Content planning is manual and slow', title: 'A content process that runs itself',
    text: 'Calendars, approvals, reminders, a shared asset library for distributors and dealers, and reporting, connected to the tools you already use.',
    tools: 'n8n · Make · Zapier · Python', ins: ['Topic list', 'Approvals', 'Asset folders'], outs: ['Monthly calendar', 'Reminders sent', 'Library kept tidy'] },
  { problem: 'We are unsure where AI belongs, if at all', title: 'A clear plan for content and your digital presence',
    text: 'What to publish and why, where tools genuinely help, where a person must decide, and how to keep the message consistent across LinkedIn, your website and sales material.',
    tools: 'Strategy · process mapping · documentation', ins: ['Audience', 'Product lines', 'Current channels'], outs: ['Content pillars', 'Rules for AI use', 'A written roadmap'] },
];

export const rsg = {
  name: 'Refrigerated Solutions Group (RSG)',
  url: 'https://refsg.com/',
  role: 'Digital Content & Strategy',
  where: 'Remote · Hudson, United States',
  when: 'Aug 2026 to Present',
  intro: 'RSG is a commercial refrigeration manufacturer with several walk-in and refrigeration product lines. I run a repeatable monthly content process for them: every topic researched, every graphic designed on brand and checked with their team before it goes out.',
  steps: [
    ['Research first', 'A sourced research brief for every topic before any design starts.'],
    ['One brand system', 'Style, layout and terminology kept in one place, so every graphic stays on brand.'],
    ['Designed by hand, with tools where useful', 'Carousels, before and after images, spec cards and diagrams, finished and ready for each platform.'],
    ['Checked by me, then shipped', 'I read each graphic against the brief and RSG’s own materials, and review it with their team before it is published. A new set every month.'],
  ],
  topics: ['Refrigerant transition', 'Controlled environment rooms', 'Retrofit kits', 'Remote monitoring'],
  tools: ['Prompt Engineering', 'Canva', 'Google Nano Banana', 'OpenAI Image 2.0', 'Adobe', 'Claude Code'],
};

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
];

export const sites = [
  { file: 'aeris', tag: 'Web design · HVAC · Concept', title: 'Aeris Climate Systems', text: 'A technical B2B site for an HVAC systems firm: a clear structure for systems and specs, with space for live monitoring data and enquiry handling.' },
  { file: 'dolphin', tag: 'Web design · Property services', title: 'Dolphin Property Services', text: 'A corporate site with separate paths for residents, tenants and commercial clients, structured so forms and requests can feed straight into a team’s workflow.' },
  { file: 'reliance', tag: 'Web design · B2B services', title: 'Reliance Property Services', text: 'A national B2B services site that explains each service line and who it is for, built around clear service pages, lead capture and vendor onboarding.' },
];

export const appScreens = [['home', 'Home'], ['weekly-plan', 'Weekly plan'], ['onboarding', 'Onboarding'], ['shopping-list', 'Shopping list']];

export const approach = [
  ['Content', 'What you publish is clear, consistent and on brand, every time.'],
  ['Accuracy', 'Numbers, units and claims are checked against your sources before anything ships.'],
  ['Digital strategy', 'A written plan for what to say, where, and why, built on your products.'],
  ['AI', 'A tool for routine work, never the decision maker. I design and check every graphic, and your team signs off.'],
];

export const steps = [
  ['A free call', 'You tell me what you publish today, who reads it and what must never be wrong. I listen first, then tell you honestly what I can take on.'],
  ['Sources and style', 'I gather your spec sheets, brand guide, approved terminology and past posts, and we agree the review checklist.'],
  ['Build the system', 'Templates, a brand and prompt system and an approval flow, tested on a small first batch that you review.'],
  ['A monthly run', 'A checked set of graphics each month, a record of sources, and notes for your team so it keeps working.'],
];

export const jobs = [
  { role: 'Digital Content & Strategy', org: 0, when: 'Aug 2026 to Present', where: 'Remote · Hudson, United States',
    text: 'Run a repeatable monthly content process for a commercial refrigeration manufacturer: sourced research for each topic, a brand system that keeps every graphic consistent, and a monthly set of carousels, before and after images, spec cards and diagrams, designed and checked with their team.',
    tools: ['Prompt Engineering', 'Canva', 'Google Nano Banana', 'OpenAI Image 2.0', 'Adobe', 'Claude Code'] },
  { role: 'Data & Automation Engineer', org: 1, when: 'Jul 2026 to Present', where: 'Remote · Shanghai, China',
    text: 'Build and maintain automated data workflows that collect, check and report on information for the team. Run quality checks on operational data to catch and fix inconsistencies, and work with product teams to turn requirements into repeatable processes and dashboards.',
    tools: ['n8n', 'SQL', 'Python', 'Claude Code', 'Contentful', 'Algolia', 'Snowflake', 'Replit', 'Salesforce', 'React', 'TypeScript', 'JavaScript', 'CSS'] },
  { role: 'Founder’s Office', org: 2, when: 'Jan 2025 to Jul 2026', where: 'Remote · San Francisco, United States',
    text: 'Worked directly with the founders to map how work and data move through the company, and turned that into process maps, workflow charts and technical SOPs. Wrote automation guidelines and technical documentation covering data quality rules, access control and regular backups, and defined structured data setups and reporting standards so product and operations teams could rely on the numbers.',
    tools: ['Process mapping', 'Technical SOPs', 'Workflow charts', 'Technical writing', 'Airtable', 'Python', 'JavaScript', 'Claude Code'] },
  { role: 'MIS Engineer', org: 3, when: 'Dec 2023 to Dec 2024', where: 'On-site · Dublin, Ireland',
    text: 'Reviewed large volumes of operational and inventory data, flagging errors and inconsistencies against quality standards. Worked with IT and operations teams to fix data problems and keep information accurate and available.',
    tools: ['Excel', 'Python', 'JavaScript', 'Power BI'] },
  { role: 'Content & Digital Project Support', org: 4, when: 'Jun 2020 to Feb 2021', where: 'Remote · Yaoundé, Cameroon',
    text: 'Supported digital strategy projects from start to finish: produced written content and visual reports for stakeholders, designed summaries and graphics in Canva, wrote step by step SOPs with clear quality standards, and coordinated project tasks and data so deliverables stayed on schedule.',
    tools: ['Content production', 'Design', 'SOPs', 'Project management', 'Canva', 'Excel'] },
];

export const skills: [string, string[]][] = [
  ['Industrial graphic design', ['Adobe Creative Cloud', 'Canva', 'Figma', 'Carousels', 'Spec cards', 'Diagrams and infographics', 'Before and after images', 'Brand systems']],
  ['Prompt engineering', ['Master prompt systems', 'Claude', 'OpenAI Image 2.0', 'Google Nano Banana', 'Gemini', 'Claude Code']],
  ['Automation', ['n8n', 'Make', 'Zapier', 'Python', 'REST APIs', 'Webhooks', 'Airtable', 'Git/GitHub']],
  ['AI & digital strategy', ['Content strategy', 'LinkedIn content', 'AI usage rules', 'Process mapping', 'Documentation']],
  ['Web design and front end', ['Website design', 'UI/UX design', 'Figma', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vite']],
  ['Backend', ['Python', 'SQL', 'Supabase', 'Snowflake', 'REST APIs', 'GitHub Actions']],
  ['CMS and e-commerce', ['Contentful', 'WordPress', 'Shopify', 'Salesforce']],
  ['Data and reporting', ['SQL', 'Snowflake', 'Power BI', 'Tableau', 'Databricks', 'Algolia']],
  ['Motion and video', ['Remotion', 'Kling', 'Runway', 'ElevenLabs']],
];

export const faqs = [
  ['Do you need to understand our products first?', 'I learn from your documents: spec sheets, manuals, brand guide and past posts. I do not pretend to be your engineer, so a person on your side signs off technical claims. My job is to make that review short and clear.'],
  ['Is everything made by AI?', 'No. I design the graphics myself in tools like Adobe and Canva. AI is used only for routine drafting and speed, never for technical claims, and you can ask for none at all. Every graphic is read against your sources, and your team approves anything technical before it is published.'],
  ['Will this replace our designers or engineers?', 'No. It is meant to take repetitive work off their desks and keep their time for judgement. Your engineers still decide what is correct.'],
  ['Which industries do you work in?', 'HVAC, commercial and industrial refrigeration, and related industrial firms: manufacturers, distributors and service businesses.'],
  ['Which platforms do you design for?', 'LinkedIn, Instagram and Facebook, plus presentations and sales material, built in each platform’s formats.'],
  ['Are you an agency?', 'No. I am an independent specialist, so you work directly with the person who designs and builds your system. I do not sell follower counts or guaranteed leads. I focus on accurate, consistent, on brand content and a process that keeps it that way.'],
  ['What happens after it is built?', 'You get written instructions, the prompt system and templates, and a walkthrough for your team, so it does not depend on me being around.'],
  ['Is our product information safe?', 'I use only the access you give me, keep backups and follow clear data handling rules. I am happy to sign an NDA before you share unreleased product details.'],
  ['How long does it take?', 'After the first call I send the scope and timeline in writing. A first batch is quick to review, so you can judge the quality before committing to a monthly run.'],
];
