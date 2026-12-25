// Everything the site says. Edit here, then run: npm run site
export const me = {
  name: 'Lonjezo Chingayipe',
  title: 'Systems developer',
  email: 'chingalonje@gmail.com',
  li: 'https://www.linkedin.com/in/lonjezano',
  gh: 'https://github.com/Lonjezano',
  post: 'System Development and Support Officer',
  org: 'Kamuzu University of Health Sciences',
  place: 'Blantyre, Malawi',
};
export const cases = {
  // Internal systems: describe the problem and the approach only. No system names, approval chains,
  // security design, versions or release plans.
  finance: {
    internal: true,
    name: 'Finance approvals',
    years: '2022 to now',
    status: 'In use. Redesign in progress',
    role: 'Maintainer since 2022, now leading the redesign',
    team: 'An earlier team built the first version. I took over its maintenance and lead the redesign.',
    context:
      'Requests for spending pass through several people before they are paid. The system had grown for years and held rules that people relied on, so it could not simply be switched off and replaced.',
    part: 'I read the whole application, agreed the rules with the people who own them, and wrote a plan. I am building the new version in phases, with automated tests, while the current one stays in use.',
    decisions: [
      [
        'Start from what is waiting',
        'An approver should open one list, longest wait first, and decide from there.',
      ],
      [
        'Say what is missing',
        'An action that cannot be used yet stays in view and gives the reason, so nobody has to guess.',
      ],
      [
        'Treat every request the same way',
        'Different kinds of request share one structure, so lists, search and reports work the same for all of them.',
      ],
      ['Show who comes next', 'People see where a request will go before they send it.'],
    ],
    result: 'The new version is working and being prepared for release.',
    stack: ['Laravel', 'MySQL', 'Alpine.js', 'Tailwind CSS'],
  },
  documents: {
    internal: true,
    name: 'Document approvals',
    years: '2026',
    status: 'In development',
    role: 'Lead developer',
    team: 'I designed the architecture and built the platform. A colleague started one of its modules.',
    context:
      'Some documents need several levels of approval, and they change along the way. Years later, people still have to be able to trust which version was approved, and by whom.',
    part: 'I designed the application, and built the approval engine and the workspace where teams write.',
    decisions: [
      [
        'Name a role, not a person',
        'Approval steps belong to roles, so the process keeps working when people change jobs.',
      ],
      [
        'Nobody approves their own work',
        'When an approver has worked on the document, the decision goes to someone else, and the record says why.',
      ],
      [
        'Keep what the approver saw',
        'Each decision is stored with the version it was made on, so a later edit cannot change what was approved.',
      ],
      [
        'Build the document from the data',
        'The final document is generated from what the team entered, so there is no second copy to drift out of step.',
      ],
    ],
    result: 'The first version is built. It is not yet in general use.',
    stack: ['Laravel', 'Livewire', 'MySQL', 'Docker'],
  },
  sso: {
    internal: true,
    name: 'Single sign-on',
    years: '2025 to now',
    role: 'Lead and sole developer of the sign-in service',
    team: 'I built the sign-in service and the package that connects applications to it. A colleague contributed to another part of the same application.',
    context:
      'When every application has its own way to sign in, people juggle passwords and access has to be managed one system at a time.',
    part: 'I built the sign-in service, the pages where people manage their account, and a package with a guide for connecting other applications.',
    decisions: [
      [
        'Use an open standard',
        'Applications written in other languages can connect with ordinary libraries.',
      ],
      [
        'Ship a package, not instructions',
        'The difficult parts live in one tested package, so each new application does not have to solve them again.',
      ],
      [
        'Separate identity from permission',
        'The sign-in service says who someone is. Each application decides what they may do.',
      ],
    ],
    result:
      'The service is in use by thousands of people, and applications have been integrated with it through the package.',
    stack: ['Laravel', 'MySQL'],
  },
  grants: {
    internal: true,
    name: 'Grant tracking',
    years: '2025 to now',
    role: 'Co-lead developer, in a small team',
    team: 'Built with colleagues in 2025. I co-lead the development and rebuilt the workflow in 2026.',
    context:
      'A research grant passes several reviews and then runs for years as a project. The review process itself changes in that time.',
    part: 'I co-lead the application, and built the versioned workflow engine behind the approvals.',
    decisions: [
      [
        'Version the workflow',
        'Administrators can change the steps. A grant already in progress stays on the version it started on.',
      ],
      [
        'One desk for each role',
        'People often hold several roles, so the dashboard shows the work of one role at a time.',
      ],
    ],
    result: 'The main stages of a grant now run on one workflow engine.',
    stack: ['Laravel', 'Livewire', 'MySQL'],
  },
  admissions: {
    name: 'Online admissions',
    years: '2023 to now',
    status: 'Live',
    link: 'https://admissions.kuhes.ac.mw/',
    linkText: 'admissions.kuhes.ac.mw',
    role: 'Interface and application logic in the 2023 team, then sole developer of the 2026 rebuild',
    team: 'The first version was a team build in 2023. I rebuilt it on my own in 2026.',
    context:
      'Applying to the university was a paper process. The 2023 system moved applications online. The next problem was what happened after an application arrived.',
    part: 'I redesigned the database and the interface, broke a very large application form into parts that can be tested, and added the selection stages, offer letters, reports and bulk downloads.',
    decisions: [
      ['Follow the written procedure', 'The selection stages follow the university’s own written procedure.'],
      [
        'Move heavy work out of the page',
        'Large sets of application files are prepared in the background and downloaded when ready.',
      ],
      ['Make one-time actions safe', 'Sending an offer twice has no second effect.'],
    ],
    result:
      'The system serves thousands of applicants. The 2026 rebuild is live, and it added the selection stages and offer letters.',
    stack: ['Laravel', 'Livewire', 'MySQL', 'Alpine.js'],
  },
  verification: {
    name: 'Certificate verification',
    years: '2024 to now',
    status: 'Live',
    link: 'https://verification.kuhes.ac.mw/',
    linkText: 'verification.kuhes.ac.mw',
    role: 'Sole developer',
    team: 'I built the first version for one graduation and am now rebuilding it for all of them.',
    context:
      'A printed certificate is only useful if someone outside the university can trust it. Certificates are reprinted, corrected and sometimes withdrawn, so a plain yes or no is not enough.',
    part: 'I designed the public check, the numbering of certificates and the staff side.',
    decisions: [
      [
        'An honest answer beats a simple one',
        'A check can say valid, replaced, revoked or not found, instead of only yes or no.',
      ],
      [
        'Every copy has its own number',
        'A check is about the exact copy in your hand, so a replaced copy can be told apart from the current one.',
      ],
    ],
    result: 'The public page is live, and I am working on the next version.',
    stack: ['Laravel', 'Livewire', 'MySQL'],
  },
  rdc: {
    name: 'Research conference',
    years: '2024 to now',
    status: 'Live',
    link: 'https://rdc.kuhes.ac.mw/',
    linkText: 'rdc.kuhes.ac.mw',
    role: 'Lead developer',
    team: 'I have been the main developer since 2024.',
    context:
      'The Research Dissemination Conference takes registrations, abstracts, payments and travel grants, then has to run a live event with badges, judging and check-in.',
    part: 'I build and support the public site and the organisers’ side, and extend both for each year’s event.',
    decisions: [
      [
        'Let the event reuse itself',
        'Each year is a new event in the same system, with its own programme, speakers, categories and sponsors.',
      ],
      [
        'Give each duty its own screen',
        'Reviewers, judges and ushers see only the task they have been given.',
      ],
      ['Certificates that can be checked', 'Attendance certificates carry a number that anyone can look up.'],
    ],
    result: 'It has supported the conference since 2024, most recently the fifth edition, and serves around 700 users.',
    stack: ['Laravel', 'MySQL', 'Alpine.js'],
  },
};
export const more = [
  [
    'Student records',
    '2022 to now',
    'Faculty support, plus student documents and assessment features in a system led by colleagues.',
  ],
  ['Student accommodation', '2026', 'Applications and room allocation. Sole developer.'],
  [
    'Sports complex website',
    'In development',
    'A public website for a university sports complex, built with a colleague in Winter CMS.',
  ],
  [
    'SMS and USSD services, Ctech',
    '2021',
    'Services for people without internet access, built with Django and Africa’s Talking.',
  ],
  [
    'Data collection tools, Ctech',
    '2021',
    'Web scraping tools that supplied data for business analytics and research, built with Django and Scrapy.',
  ],
  [
    'Campus navigation, Mzuzu University',
    '2019 to 2020',
    'Final-year project. A mobile app that finds the best walking route across campus, built in Python on OpenStreetMap data.',
  ],
];
export const jobs = [
  [
    'July 2022 to now',
    'System Development and Support Officer',
    'Kamuzu University of Health Sciences, Blantyre',
    'I lead or co-lead several of the university’s systems, from design to launch and support. I also lead containerised deployment, support faculties using the student records system, and have trained a developer and two interns. In my current title since July 2024.',
  ],
  [
    'April to June 2022',
    'Assistant IT Officer',
    'Lilongwe University of Agriculture and Natural Resources',
    'First-line support for staff and students, backups and server restarts.',
  ],
  [
    'March 2022',
    'Research Assistant',
    'Yamba Malawi, Lilongwe',
    'Interviewed people across the district in a two-week survey on how children’s lives had improved.',
  ],
  [
    'August to September 2021',
    'Research Assistant',
    'Royal Tropical Institute, Machinga',
    'Ran tablet questionnaires for a baseline study with young people, tested the study tools and transcribed the qualitative data.',
  ],
  [
    'March 2021 to 2022',
    'Software Developer',
    'Ctech Systems Limited, Lilongwe',
    'SMS and USSD applications, data collection tools, and hosting for web applications. An industrial attachment until June 2021, then commissioned projects.',
  ],
  [
    'August to October 2019',
    'IT Intern',
    'Mhub, Lilongwe',
    'Set up portable Linux drives for people without a computer of their own.',
  ],
];

// Case order on the site
export const order = ['admissions', 'finance', 'documents', 'sso', 'grants', 'verification', 'rdc'];
// Client-facing title, summary and fit for each case
export const pitch = {
  finance: {
    t: 'Rebuilding a finance approval system while people use it',
    s: 'A system that many people depend on had grown for years. I took it over, wrote down its rules, and am rebuilding it in phases while it stays in use.',
    fit: 'You have an old system that everyone depends on and nobody wants to touch.',
    demo: 'queue',
  },
  documents: {
    t: 'An approval engine that knows when someone should step aside',
    s: 'Decisions pass through several levels. The engine never asks people to approve their own work, and it keeps what each approver saw.',
    fit: 'Your approvals carry weight, and one day someone will ask who decided and why.',
    demo: 'conflict',
  },
  sso: {
    t: 'One sign-in for many applications',
    s: 'I built the sign-in service, then the package that connects an application to it. One account, and one place to manage access.',
    fit: 'Your people keep a password for every tool, and nobody is sure who still has access.',
    demo: 'signin',
  },
  grants: {
    t: 'Changing a process while work is moving through it',
    s: 'A grant can take months to pass its reviews, and the review steps change. The workflow is versioned, so new grants take the new steps and old ones finish on theirs.',
    fit: 'Your process changes, but the software makes every change painful.',
    demo: 'version',
  },
  verification: {
    t: 'Certificates that anyone can check',
    s: 'An employer scans a code or types a number. The answer is honest: valid, replaced, revoked, or not found.',
    fit: 'People outside your organisation need to trust a document you issue.',
    demo: 'cert',
  },
  admissions: {
    t: 'From online application to offer letter',
    demo: 'offer',
    s: 'Applicants apply online. Staff review, interview, select and send offers in the same place. I rebuilt it on my own in 2026.',
    fit: 'Applications arrive online, and then everything happens in spreadsheets.',
  },
  rdc: {
    t: 'A yearly conference run from one system',
    s: 'Abstracts, reviews, payments, badges, judging, check-in and certificates, for a yearly event with around 700 users.',
    fit: 'You run an event or a programme with many moving parts and a small team.',
  },
};
export const need = [
  [
    'Approvals that get stuck',
    'Requests with rules, limits and several people to pass. I build the workflow, the reminders and the record.',
    ['finance', 'documents', 'grants'],
  ],
  [
    'An old system nobody wants to touch',
    'I read it, write down what it really does, and rebuild it in phases while people keep working.',
    ['finance', 'admissions'],
  ],
  [
    'A password for every tool',
    'One account across your applications, with access you can see and take away.',
    ['sso'],
  ],
  [
    'Paper and spreadsheets',
    'Applications, certificates, events and records, moved to a system that works on a phone.',
    ['admissions', 'verification', 'rdc'],
  ],
];
export const how = [
  [
    'Follow one real request',
    'I watch one piece of work go from start to finish, and read the code if there is any.',
  ],
  ['Write the rules down', 'You get the rules in plain words and correct them before I build.'],
  [
    'Release in phases',
    'Each phase is something people can use. The old way stays available until the new one is trusted.',
  ],
  ['Hand it over', 'Tests, a guide and release notes, so your own team can run it without me.'],
];
export const topics = [
  'approvals that get stuck',
  'an old system',
  'sign-in and access',
  'paper and spreadsheets',
  'a senior engineering role',
  'something else',
];

// Before and after, shown on the homepage
export const beforeAfter = {
  admissions: [
    'Applying to the university was a paper process.',
    'Thousands of applicants apply online. Staff review, interview, select and send offers in the same place. I rebuilt it on my own in 2026.',
  ],
  finance: [
    'Approvers had to look in several places for the work waiting for them.',
    'My redesign gives them one list that shows what is waiting and what is missing. The queue at the top of this page shows the idea.',
  ],
  documents: [
    'People had to trust which version was approved, and by whom.',
    'The engine passes over anyone who worked on the document, and it keeps what each approver saw. It is in development.',
  ],
  sso: [
    'Each application had its own way to sign in, and access was managed one system at a time.',
    'One account, used by thousands of people, and one place to manage access.',
  ],
  grants: [
    'The review steps change while grants are still moving through them.',
    'Each grant finishes on the version it started with. New grants take the new steps.',
  ],
  verification: [
    'A certificate gets corrected, reprinted or withdrawn. The paper in your hand does not know.',
    'A public check gives the current answer: valid, replaced, revoked or not found.',
  ],
};
export const shortNames = {
  finance: 'Finance approvals',
  documents: 'Document approvals',
  sso: 'Single sign-on',
  grants: 'Grant tracking',
  verification: 'Certificate checks',
  admissions: 'Online admissions',
  rdc: 'Research conference',
};
export const forWhom = [
  'a company',
  'a school or university',
  'a health organisation',
  'a non-profit',
  'a government office',
  'my own project',
];
export const bio = [
  'I am a systems developer with more than five years of experience. My first projects were SMS and USSD services for people without internet access, so I still build pages that load fast and work on a small phone.',
  'Today I build the systems a health sciences university in Malawi depends on. I take them from requirements and design through launch and long-term support, and I train developers and interns along the way.',
  'I care most about software for health and education in places with slow connections and few resources. I have also worked as a research assistant, interviewing people in the field.',
  'I work from Blantyre, two hours ahead of London in winter, so my day overlaps with all of Europe and the morning in New York. I mostly use Laravel, Livewire, Alpine.js, MySQL and Docker. I have also delivered work in Django and WordPress.',
];

export const skills = [
  ['Languages', 'PHP, Python, JavaScript, Java, Kotlin, C#, HTML and CSS'],
  ['Frameworks', 'Laravel, Livewire, Laminas, Django, React, Node.js, .NET, Tailwind CSS, Alpine.js and Scrapy'],
  ['Data and tools', 'MySQL, PostgreSQL, MongoDB, Git, Docker, Linux, Figma and WordPress'],
  ['Practices', 'Systems design, database architecture, REST API integration, CI/CD and requirements analysis'],
  ['I speak', 'English and Chichewa, and I am learning Japanese'],
  ['Community', 'Blantyre Rotaract Club and Greater Kabula Leo Lion Club'],
];
