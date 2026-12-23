export const LINKEDIN = 'https://www.linkedin.com/in/pritamlaskar/';
export const BEHANCE = 'https://www.behance.net/pritamlaskar2';
export const BEHANCE_APP = 'https://www.behance.net/gallery/257583617/Vegan-Meal-Planner-App-UIUX-Design';
export const RSG_LINKEDIN = 'https://www.linkedin.com/company/refsg/home/';

export const facts = [
  ['Automation & data', 'integrations and dashboards'],
  ['60+ graphics', 'for RSG, September to November 2026'],
  ['US · UK · EU', 'timezone overlap'],
];

export const roles = [
  ['Automation and integrations', 'Connecting your forms, CRM, project, accounting and file tools, so information is entered once and moves on its own.'],
  ['Data dashboards', 'One clear view of enquiries, projects, budgets and timelines, built on data that is checked before anyone relies on it.'],
  ['Prompt engineering and AI', 'Documented prompts and rules for routine drafting and sorting, with a person deciding wherever it matters.'],
  ['Industrial content and design', 'Technical graphics, spec cards and diagrams that make a product or process easy to understand.'],
];

export const flow = [
  ['New enquiry', 'Website form creates a CRM record'],
  ['Project set up', 'Folders, tasks and owner assigned'],
  ['Budget and schedule', 'Synced from your project tools'],
  ['Data check', 'Gaps and mismatches flagged'],
  ['Live dashboard', 'One view for your team'],
];

export const audiences = [
  { title: 'Builders and design-build firms', tag: 'Integrations · dashboards',
    text: 'Enquiries, estimates, schedules and budgets often sit in separate tools. I connect them and show where every project stands.',
    points: ['Lead to project handover without retyping', 'Budget and timeline dashboards', 'Client and trade partner updates', 'Clean, consistent records'] },
  { title: 'Industrial manufacturers', tag: 'Content · product data',
    text: 'HVAC, refrigeration and other technical brands need content that engineers trust, and a process that keeps it coming.',
    points: ['Technical graphics checked against your specs', 'Content calendar and approvals', 'Asset libraries for distributors', 'Product data kept consistent'] },
];

export const companies = [
  { name: 'RSG', url: 'https://refsg.com/', logo: '/assets/logos/rsg.jpg', tag: 'Refrigeration manufacturer' },
  { name: 'Crimson Education', url: 'https://www.crimsoneducation.org/', logo: '/assets/logos/crimson.jpg', tag: 'Unicorn' },
  { name: 'Weekday', url: 'https://www.weekday.works/', logo: '/assets/logos/weekday.jpg', tag: 'YC W21' },
  { name: 'Tesco Ireland', url: 'https://www.tesco.ie/', logo: '/assets/logos/tesco.jpg' },
  { name: 'United Nations Volunteers', url: 'https://www.unv.org/', logo: '/assets/logos/unv.svg' },
];

export const services = [
  { problem: 'Our tools do not talk to each other', title: 'Integrations between the systems you already use',
    text: 'I map how information moves through your business, then connect the tools with APIs, webhooks and workflow platforms, with error alerts and written notes.',
    tools: 'n8n · Make · Zapier · REST APIs · Python', ins: ['Web forms', 'CRM', 'Project and accounting tools'], outs: ['Synced records', 'Fewer manual steps', 'Failure alerts'] },
  { problem: 'We cannot see where projects stand', title: 'A dashboard your team can rely on',
    text: 'Budget, schedule, pipeline and workload in one place, with the data checked at the source so the numbers can be trusted.',
    tools: 'SQL · Python · Power BI · web dashboards', ins: ['Project data', 'Budgets', 'Schedules'], outs: ['Live overview', 'Exceptions flagged', 'Scheduled reports'] },
  { problem: 'We retype the same data every week', title: 'Workflows that run without chasing',
    text: 'Reminders, approvals, handovers, documents and reports run automatically, with a person approving the steps that need judgement.',
    tools: 'n8n · Airtable · Python · process mapping', ins: ['Current process', 'Spreadsheets', 'Email steps'], outs: ['Process map', 'Automated workflow', 'Team SOPs'] },
  { problem: 'We need accurate technical content', title: 'Technical graphics people read at a glance',
    text: 'Carousels, spec cards, diagrams and product explainers in your brand, researched per topic and checked against your documents.',
    tools: 'Adobe · Canva · Figma', ins: ['Spec sheets', 'Manuals and CAD', 'Product photos'], outs: ['Carousels', 'Spec cards', 'Diagrams'] },
  { problem: 'We are unsure where AI belongs, if at all', title: 'A plain plan for automation and AI',
    text: 'What is worth automating, where AI genuinely helps, where a person must decide, and what to leave alone.',
    tools: 'Strategy · process mapping · documentation', ins: ['Team tasks', 'Current tools', 'Pain points'], outs: ['Priority list', 'Rules for AI use', 'A written roadmap'] },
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
  ['Automation', 'Built around how your team already works, with alerts when something fails.'],
  ['Accuracy', 'Data, numbers and claims are checked against their source before anyone relies on them.'],
  ['Content', 'Clear, consistent and on brand, designed for people who know the product.'],
  ['AI', 'A tool for routine work, never the decision maker. I check the output, and your team signs off.'],
];

export const steps = [
  ['A free call', 'You tell me what your team repeats, where information gets lost and what must never be wrong. I listen first.'],
  ['Map it', 'I map your tools, data and steps, and we agree what is worth building and in what order.'],
  ['Build and test', 'A small first piece, such as one integration or one dashboard view, tested with your real process.'],
  ['Hand over and support', 'Written notes and a walkthrough, then changes as your process moves.'],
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
  ['Automation', ['n8n', 'Make', 'Zapier', 'Python', 'REST APIs', 'Webhooks', 'Airtable', 'Git/GitHub']],
  ['Backend', ['Python', 'SQL', 'Supabase', 'Snowflake', 'REST APIs', 'GitHub Actions']],
  ['Data and reporting', ['SQL', 'Snowflake', 'Power BI', 'Tableau', 'Databricks', 'Algolia']],
  ['Web design and front end', ['Website design', 'UI/UX design', 'Figma', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vite']],
  ['CMS and e-commerce', ['Contentful', 'WordPress', 'Shopify', 'Salesforce']],
  ['Prompt engineering', ['Master prompt systems', 'Claude', 'OpenAI Image 2.0', 'Google Nano Banana', 'Gemini', 'Claude Code']],
  ['Industrial graphic design', ['Adobe Creative Cloud', 'Canva', 'Figma', 'Carousels', 'Spec cards', 'Diagrams and infographics', 'Before and after images', 'Brand systems']],
  ['AI & digital strategy', ['Content strategy', 'LinkedIn content', 'AI usage rules', 'Process mapping', 'Documentation']],
  ['Motion and video', ['Remotion', 'Kling', 'Runway', 'ElevenLabs']],
];

export const faqs = [
  ['Which businesses do you work with?', 'Two main groups: builders and design-build firms that need their systems connected and visible, and industrial manufacturers, especially HVAC and refrigeration, that need accurate technical content and tidy product data.'],
  ['Do we have to change our software?', 'Usually not. I start with the tools you already pay for and connect them. I only suggest a change when a tool cannot share its data.'],
  ['What can a dashboard show?', 'Whatever your tools can provide, for example enquiries, project stages, budget against actuals, schedule and overdue items. We agree the list before I build.'],
  ['Is everything done by AI?', 'No. Most automation is plain rules and integrations. AI is used only where it helps, I check its output, and you can ask for none at all.'],
  ['Are you an agency?', 'No. I am an independent specialist, so you work directly with the person who designs and builds your system.'],
  ['What happens after it is built?', 'You get written instructions, the workflows themselves and a walkthrough, so it does not depend on me being around.'],
  ['Is our information safe?', 'I use only the access you give me and follow clear data handling rules. I am happy to sign an NDA before you share anything.'],
  ['How long does it take?', 'After the first call I send the scope and timeline in writing. We start small, so you can judge the quality early.'],
];
