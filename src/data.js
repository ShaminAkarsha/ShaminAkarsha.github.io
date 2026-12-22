// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to put your own details on the site.
//  Everything shown on the page comes from here.
//  Leave a field as an empty string or empty list to hide it.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Akarsha',
  role: 'Computer Science Graduate Student',
  tagline: 'I build intelligent systems and explore how machines learn, reason and see.',
  location: '',
  email: 'shaminakarsha@gmail.com',
  // Put a PDF named resume.pdf in the /public folder, or change this to a full URL.
  resumeUrl: 'resume.pdf',
  // Optional photo: put the image in /public and write its file name here, e.g. 'me.jpg'.
  photo: '',
  links: [
    { label: 'GitHub', url: 'https://github.com/ShaminAkarsha' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/akarsha-shamin-84a824218/' },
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
    { degree: 'BSc (Hons) in Computer Science', school: 'University of Colombo School of Computing', period: '2022 – 2027', note: '' },
    { degree: 'BCS Professional Diploma in ICT', school: 'BCS Sri Lanka Region', period: '2020 – 2026', note: 'Completed all three levels: Certificate, Diploma and PGD' },
    { degree: 'GCE A/Ls, Mathematics and ICT', school: 'D. S. Senanayake College', period: 'Feb 2020 – Feb 2022', note: '3 As in all main subjects' },
    { degree: 'Diploma in English Language and Literature', school: 'National Institute of Business Management (NIBM)', period: 'Started Mar 2022', note: 'Completed' },
    { degree: 'Diploma in IT (International), DiTEC', school: 'ESOFT Metro Campus', period: 'Aug 2019', note: 'Final project: a basic stock management application' },
  ],
  skills: {
    Languages: ['Python', 'TypeScript', 'Java', 'C++', 'SQL'],
    'ML & Data': ['PyTorch', 'scikit-learn', 'Pandas', 'OpenCV'],
    'Web & Cloud': ['React', 'Node.js', 'Docker', 'Azure', 'Git'],
  },
};

// status: 'Current' marks ongoing work; anything else is shown as-is.
// images: files in /public (or full URLs); the first one is the cover.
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
    images: ['projects/etickets-1.webp', 'projects/etickets-2.webp'],
    links: [],
  },
  {
    title: 'FixMe',
    status: 'May – Aug 2025',
    description:
      'A platform that connects people with nearby service providers in real time, with separate mobile apps for customers and technicians and a web app for service centers, moderators and admins. An instant matching feature finds the nearest suitable technician for a job, and Google Maps integration tracks their location live. I led the project team.',
    tags: ['Flutter', 'React', 'Node.js', 'Express', 'Firebase', 'Google Maps'],
    images: ['projects/fixme-1.webp', 'projects/fixme-2.webp'],
    links: [
      { label: 'Demo video', url: 'https://youtu.be/F_koC8zo41I' },
      { label: 'User manual', url: 'fixme-user-manual.pdf' },
    ],
  },
  {
    title: 'Saman Caterers',
    status: 'Aug 2024 – Apr 2025',
    description:
      'A web solution for a catering company covering orders with custom or pre-set menus, real-time delivery truck tracking and stock management. I led the team of four developers and was responsible for all parts of the project, including the UI and back end for inventory, order placement, management and the admin dashboard.',
    tags: ['PHP', 'JavaScript', 'HTML', 'CSS', 'MySQL', 'PayHere', 'Firestore'],
    images: ['projects/saman-1.webp', 'projects/saman-2.webp', 'projects/saman-3.webp'],
    links: [],
  },
  {
    title: 'Wish2Share',
    status: 'Oct 2024',
    description:
      'An affiliate marketing web application for creating personalized wish lists and organizing events such as birthdays, anniversaries and holidays. I designed and built the UI, including the homepage, and integrated the Amazon Product Advertising API so users can search for products and add them straight to their lists.',
    tags: ['React', 'Firebase', 'Amazon PAPI'],
    images: ['projects/wish2share-1.webp'],
    links: [],
  },
  {
    title: 'TripYaman',
    status: 'Jun – Aug 2024',
    description:
      'A platform that connects travelers with guides. I led the three-member team and contributed to the admin portal, travel package requests and payments, and package listing and management.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    links: [],
  },
];

export const research = [
  {
    title: 'Passkey Migration Security Research',
    venue: 'Final year research, Feb 2026 – Present',
    authors: 'Akarsha Shamin',
    summary:
      'A security and privacy analysis of cross-provider passkey migration using the FIDO Credential Exchange Protocol. A PASTA threat model, with STRIDE applied to each data flow, covers the full export, transfer and import flow and identifies 26 threats (9 high severity) and their root causes. A proof-of-concept CXP/CXF testbed with spec-minimal and hardened profiles is in development, with an attack harness to test which threats can be exploited and which mitigations work.',
    links: [],
  },
];

export const achievements = [
  { year: '2nd year', title: 'Director’s List', detail: 'Selected in both the 1st and 2nd semesters of 2nd year, University of Colombo School of Computing (UCSC).' },
  { year: 'CTF', title: '4th place, Cybershield 2.0', detail: 'Capture the Flag cybersecurity competition.' },
  { year: '2021', title: 'Best Performing Student in Common Stream', detail: 'Awarded at the D. S. Senanayake College Annual Prize Giving 2021.' },
];
