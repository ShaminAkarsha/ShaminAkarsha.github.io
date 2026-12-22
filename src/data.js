// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to put your own details on the site.
//  Everything shown on the page comes from here.
//  Leave a field as an empty string or empty list to hide it.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Akarsha',
  role: 'Computer Science Graduate Student',
  tagline: 'I build intelligent systems and explore how machines learn, reason and see.',
  location: 'Your City, Country',
  email: 'you@example.com',
  // Put a PDF named resume.pdf in the /public folder, or change this to a full URL.
  resumeUrl: 'resume.pdf',
  // Optional photo: put the image in /public and write its file name here, e.g. 'me.jpg'.
  photo: '',
  links: [
    { label: 'GitHub', url: 'https://github.com/ShaminAkarsha' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/akarsha-shamin-84a824218/' },
    { label: 'Google Scholar', url: 'https://scholar.google.com/' },
  ],
};

export const about = {
  paragraphs: [
    'I am a graduate student in Computer Science focused on building reliable, efficient and useful software. My work sits where research meets engineering: turning ideas from papers into systems people can actually use.',
    'Outside of coursework I enjoy contributing to open source, mentoring juniors and writing about what I learn.',
  ],
  interests: [
    'Machine Learning',
    'Computer Vision',
    'Distributed Systems',
    'Natural Language Processing',
    'Human-Computer Interaction',
    'Cloud Computing',
  ],
  education: [
    { degree: 'M.Sc. in Computer Science', school: 'Your University', period: '2025 – Present', note: 'Focus: Machine Learning' },
    { degree: 'B.Sc. in Computer Science', school: 'Your University', period: '2021 – 2025', note: 'First Class Honours' },
  ],
  skills: {
    Languages: ['Python', 'TypeScript', 'Java', 'C++', 'SQL'],
    'ML & Data': ['PyTorch', 'scikit-learn', 'Pandas', 'OpenCV'],
    'Web & Cloud': ['React', 'Node.js', 'Docker', 'Azure', 'Git'],
  },
};

// status: 'Current' marks ongoing work; anything else is shown as-is.
export const projects = [
  {
    title: 'Passkey Migration Security Research',
    status: 'Current',
    description:
      'Final year research analysing the security and privacy of moving passkeys between providers with the FIDO Credential Exchange Protocol. I built a PASTA and STRIDE threat model of the full export, transfer and import flow, identifying 26 threats (9 high severity). I am now developing a CXP/CXF testbed and an attack harness that simulates replay, tampering and man-in-the-middle attacks to see which threats are exploitable and which mitigations work.',
    tags: ['TypeScript', 'OWASP Threat Dragon', 'Passkeys', 'Authentication'],
    links: [],
  },
  {
    title: 'ETickets',
    status: 'Mar – Apr 2026',
    description:
      'A web application to manage, distribute and verify event tickets for the Rotaract Club. It supports multiple events, lets designated users register participants, and generates tickets with unique QR-based IDs. Tickets are delivered automatically over WhatsApp with predefined captions and QR codes.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Azure DevOps'],
    links: [],
  },
  {
    title: 'FixMe',
    status: 'May – Aug 2025',
    description:
      'A platform that connects people with nearby service providers in real time, with separate mobile apps for customers and technicians and a web app for service centers, moderators and admins. An instant matching feature finds the nearest suitable technician for a job, and Google Maps integration tracks their location live.',
    tags: ['Flutter', 'React', 'Node.js', 'Express', 'Firebase', 'Google Maps'],
    links: [],
  },
  {
    title: 'Saman Caterers',
    status: 'Aug 2024 – Apr 2025',
    description:
      'A web solution for a catering company covering orders with custom or pre-set menus, real-time delivery truck tracking and stock management. In a team of four developers, I contributed to the UI and back end for inventory, order placement, management and the admin dashboard.',
    tags: ['PHP', 'JavaScript', 'HTML', 'CSS', 'MySQL', 'PayHere', 'Firestore'],
    links: [],
  },
  {
    title: 'Wish2Share',
    status: 'Oct 2024',
    description:
      'An affiliate marketing web application for creating personalized wish lists and organizing events such as birthdays, anniversaries and holidays. I designed and built the UI, including the homepage, and integrated the Amazon Product Advertising API so users can search for products and add them straight to their lists.',
    tags: ['React', 'Firebase', 'Amazon PAPI'],
    links: [],
  },
  {
    title: 'TripYaman',
    status: 'Jun – Aug 2024',
    description:
      'A platform that connects travelers with guides. As part of a three-member team, I contributed to the admin portal, travel package requests and payments, and package listing and management.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    links: [],
  },
];

export const research = [
  {
    title: 'Title of Your Paper or Research Project',
    venue: 'Conference / Journal / Thesis, 2026',
    authors: 'Akarsha, Co-Author, Supervisor',
    summary: 'Two or three sentences on the research question, the method and the key finding.',
    links: [
      { label: 'Paper', url: '#' },
      { label: 'Code', url: '#' },
    ],
  },
  {
    title: 'Ongoing Research Topic',
    venue: 'In progress, Your Lab',
    authors: 'Supervised by Prof. Name',
    summary: 'What you are currently investigating and what you hope to show.',
    links: [],
  },
];

export const achievements = [
  { year: '2026', title: 'Graduate Research Scholarship', detail: 'Awarded by Your University for research excellence.' },
  { year: '2025', title: "Dean's List", detail: 'Top 5% of the graduating class.' },
  { year: '2025', title: 'Hackathon Winner', detail: 'First place at Example Hackathon among 80 teams.' },
  { year: '2024', title: 'Teaching Assistant', detail: 'Data Structures and Algorithms, 120 students.' },
];
