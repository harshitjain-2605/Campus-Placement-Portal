import {
  StudentProfile,
  JobOpportunity,
  Company,
  ApplicationRecord,
  NotificationItem,
  ReportItem
} from './types';

export const mockStudent: StudentProfile = {
  id: 'std_2026_01',
  name: 'Aarav Sharma',
  rollNumber: '21BCE1042',
  email: 'aarav.sharma@campus.edu',
  phone: '+91 98765 43210',
  dateOfBirth: '2003-08-14',
  address: 'Room 312, Boys Hostel B, University Campus',
  college: 'National Institute of Technology',
  department: 'School of Computer Science & Engineering',
  branch: 'Computer Science and Engineering',
  degree: 'B.Tech',
  semester: 7,
  batchYear: 2026,
  cgpa: 8.84,
  tenthPercent: 93.6,
  twelfthPercent: 94.2,
  activeBacklogs: 0,
  clearedBacklogs: 0,
  careerSummary: 'Final-year Computer Science undergraduate with hands-on experience in distributed systems, modern web development, and cloud architectures. Looking to join high-impact engineering teams building scalable production infrastructure.',
  resumeFileName: 'Aarav_Sharma_SWE_Resume_2026.pdf',
  resumeUploadDate: '2026-11-12',
  skills: [
    'React', 'TypeScript', 'Node.js', 'Python', 'Go',
    'PostgreSQL', 'Docker', 'AWS', 'Data Structures & Algorithms',
    'System Design', 'Git'
  ],
  preferredRoles: ['Software Engineer', 'Full Stack Developer', 'Cloud / DevOps Engineer'],
  preferredLocations: ['Bengaluru', 'Hyderabad', 'Pune', 'Remote'],
  linkedinUrl: 'https://linkedin.com/in/aarav-sharma-demo',
  githubUrl: 'https://github.com/aarav-sharma-campus',
  portfolioUrl: 'https://aaravsharma.dev',
  projects: [
    {
      title: 'Distributed Task Queue System',
      description: 'Built a lightweight persistent job queue in Go & Redis capable of 12,000 tasks/sec with retry mechanisms, exponential backoff, and worker pooling.',
      technologies: ['Go', 'Redis', 'Docker', 'gRPC'],
      link: 'https://github.com/aarav/task-queue'
    },
    {
      title: 'Campus Lost & Found Smart Platform',
      description: 'College portal with image embeddings to match found items with reported loss logs, serving 4,500 active campus students.',
      technologies: ['React', 'Python FastAPI', 'CLIP Model', 'PostgreSQL'],
      link: 'https://github.com/aarav/campus-lost-found'
    }
  ],
  certifications: [
    { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2025' },
    { name: 'Meta Front-End Developer Professional Certificate', issuer: 'Coursera / Meta', year: '2024' }
  ],
  placementStatus: 'In Process'
};

export const mockCompanies: Company[] = [
  {
    id: 'comp_google',
    name: 'Google',
    logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=100&auto=format&fit=crop&q=80',
    industry: 'Technology',
    tier: 'Super Dream',
    website: 'https://careers.google.com',
    location: 'Bengaluru / Hyderabad',
    description: 'Google is a global technology leader focused on building products that organize the world’s information and make it universally accessible.',
    pocName: 'Ananya Deshmukh',
    pocEmail: 'adeshmukh-recruiting@google.demo',
    pocPhone: '+91 80 6721 8000',
    totalHired: 14,
    activeOpenings: 2,
    totalApplications: 184,
    status: 'Active'
  },
  {
    id: 'comp_microsoft',
    name: 'Microsoft',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
    industry: 'Technology',
    tier: 'Super Dream',
    website: 'https://careers.microsoft.com',
    location: 'Hyderabad / Bengaluru / Noida',
    description: 'Microsoft enables digital transformation for the era of an intelligent cloud and an intelligent edge through products like Azure, Teams, and Office 365.',
    pocName: 'Vikram Sengupta',
    pocEmail: 'vikram.s@microsoft.demo',
    pocPhone: '+91 80 4010 3000',
    totalHired: 18,
    activeOpenings: 1,
    totalApplications: 242,
    status: 'Active'
  },
  {
    id: 'comp_cisco',
    name: 'Cisco Systems',
    logo: 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=100&auto=format&fit=crop&q=80',
    industry: 'Technology',
    tier: 'Dream',
    website: 'https://jobs.cisco.com',
    location: 'Bengaluru',
    description: 'Cisco helps companies connect and monitor devices, secure and automate operations, and compute and manage data.',
    pocName: 'Ritu Verma',
    pocEmail: 'rverma@cisco.demo',
    pocPhone: '+91 80 4426 0000',
    totalHired: 26,
    activeOpenings: 1,
    totalApplications: 165,
    status: 'Active'
  },
  {
    id: 'comp_amazon',
    name: 'Amazon',
    logo: 'https://images.unsplash.com/photo-1523474253246-64e03e530a6c?w=100&auto=format&fit=crop&q=80',
    industry: 'Technology',
    tier: 'Super Dream',
    website: 'https://amazon.jobs',
    location: 'Bengaluru / Chennai',
    description: 'Guided by customer obsession rather than competitor focus, passion for invention, commitment to operational excellence, and long-term thinking.',
    pocName: 'Karthik Raman',
    pocEmail: 'karthikr-hr@amazon.demo',
    pocPhone: '+91 80 4150 0000',
    totalHired: 22,
    activeOpenings: 1,
    totalApplications: 310,
    status: 'Active'
  },
  {
    id: 'comp_goldman',
    name: 'Goldman Sachs',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&auto=format&fit=crop&q=80',
    industry: 'Fintech & Banking',
    tier: 'Super Dream',
    website: 'https://goldmansachs.com/careers',
    location: 'Bengaluru / Mumbai',
    description: 'Leading global financial institution that provides a range of financial services across investment banking, securities, and asset management.',
    pocName: 'Meera Iyer',
    pocEmail: 'meera.iyer@gs.demo',
    pocPhone: '+91 80 6637 1000',
    totalHired: 12,
    activeOpenings: 1,
    totalApplications: 198,
    status: 'Active'
  },
  {
    id: 'comp_deloitte',
    name: 'Deloitte USI',
    logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=100&auto=format&fit=crop&q=80',
    industry: 'Management Consulting',
    tier: 'Dream',
    website: 'https://deloitte.com/careers',
    location: 'Hyderabad / Pune / Bengaluru',
    description: 'Global management consulting and advisory powerhouse providing audit, consulting, financial advisory, and risk services.',
    pocName: 'Suresh Nambiar',
    pocEmail: 'snambiar@deloitte.demo',
    pocPhone: '+91 40 6762 1000',
    totalHired: 45,
    activeOpenings: 2,
    totalApplications: 420,
    status: 'Active'
  },
  {
    id: 'comp_oracle',
    name: 'Oracle Corporation',
    logo: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=100&auto=format&fit=crop&q=80',
    industry: 'Data & AI',
    tier: 'Dream',
    website: 'https://oracle.com/careers',
    location: 'Bengaluru / Hyderabad',
    description: 'Provides cloud infrastructure and database software solutions that power enterprise operations globally.',
    pocName: 'Deepak Joshi',
    pocEmail: 'deepak.j@oracle.demo',
    pocPhone: '+91 80 4107 0000',
    totalHired: 20,
    activeOpenings: 1,
    totalApplications: 140,
    status: 'Upcoming'
  },
  {
    id: 'comp_tcs',
    name: 'TCS Digital',
    logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&auto=format&fit=crop&q=80',
    industry: 'Technology',
    tier: 'Standard',
    website: 'https://tcs.com/careers',
    location: 'Pan-India',
    description: 'Flagship engineering and innovation division of Tata Consultancy Services, focusing on emerging cloud and AI architectures.',
    pocName: 'Alok Trivedi',
    pocEmail: 'alok.trivedi@tcs.demo',
    pocPhone: '+91 22 6778 9999',
    totalHired: 120,
    activeOpenings: 1,
    totalApplications: 650,
    status: 'Active'
  }
];

export const mockJobs: JobOpportunity[] = [
  {
    id: 'job_google_swe',
    companyId: 'comp_google',
    companyName: 'Google',
    companyLogo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=100&auto=format&fit=crop&q=80',
    roleTitle: 'Associate Software Engineer (University Graduate)',
    jobType: 'Full-Time',
    tier: 'Super Dream',
    ctc: '₹28 - ₹32 LPA',
    location: 'Bengaluru / Hyderabad',
    deadline: '2026-11-28',
    driveDate: '2026-12-05',
    postedDate: '2026-11-01',
    description: 'Join Google engineering teams to work on mission-critical distributed systems, scalable web applications, and cutting-edge machine learning solutions.',
    responsibilities: [
      'Design, write, test, and deploy production software across Google scale architectures.',
      'Collaborate with product managers and UX designers on technical roadmaps.',
      'Optimize algorithms for latency, scalability, and resource utilization.',
      'Participate in code reviews and engineering design proposals.'
    ],
    requirements: [
      'Strong proficiency in C++, Java, Python, or Go.',
      'Deep conceptual understanding of Data Structures, Algorithms, and OOP principles.',
      'Familiarity with OS fundamentals, concurrency, and computer networking.',
      'Excellent analytical and problem-solving skills.'
    ],
    skillsRequired: ['Python', 'C++', 'Java', 'Data Structures & Algorithms', 'Linux', 'Distributed Systems'],
    eligibility: {
      minCgpa: 8.0,
      allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication'],
      maxBacklogs: 0,
      batchYear: 2026,
      min10thPercentage: 80,
      min12thPercentage: 80
    },
    rounds: ['Online Coding Challenge (2 Qs)', 'Technical Interview I (DSA & Problem Solving)', 'Technical Interview II (System Basics)', 'Googliness & Leadership'],
    applicantsCount: 184,
    openingsCount: 15,
    isBookmarked: true
  },
  {
    id: 'job_microsoft_swe',
    companyId: 'comp_microsoft',
    companyName: 'Microsoft',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
    roleTitle: 'Software Engineering Intern (Summer 2026) + PPO',
    jobType: 'Internship + PPO',
    tier: 'Super Dream',
    ctc: '₹25 LPA (Post-PPO)',
    stipend: '₹1,25,000 / month',
    location: 'Hyderabad / Bengaluru',
    deadline: '2026-11-26',
    driveDate: '2026-12-02',
    postedDate: '2026-11-04',
    description: 'Work directly on products like Azure, Office 365, or Developer Tools alongside principal software architects during an intensive 8-week summer internship with pre-placement offer opportunity.',
    responsibilities: [
      'Implement features for high-throughput cloud infrastructure services.',
      'Write comprehensive unit and integration tests with continuous deployment.',
      'Analyze telemetry data to proactively detect system performance bottlenecks.'
    ],
    requirements: [
      'Proficiency in modern C#, C++, Java, or TypeScript.',
      'Solid foundations in algorithms, multi-threading, and memory management.',
      'Curiosity for distributed systems and cloud microservices.'
    ],
    skillsRequired: ['TypeScript', 'C#', 'Java', 'Algorithms', 'Azure', 'Git'],
    eligibility: {
      minCgpa: 7.5,
      allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Data Science', 'Electronics and Communication'],
      maxBacklogs: 0,
      batchYear: 2026,
      min10thPercentage: 75,
      min12thPercentage: 75
    },
    rounds: ['Online Assessment (Codility)', 'Technical Round 1', 'Technical Round 2', 'AA Round (Director Interview)'],
    applicantsCount: 242,
    openingsCount: 20,
    isBookmarked: true
  },
  {
    id: 'job_cisco_net',
    companyId: 'comp_cisco',
    companyName: 'Cisco Systems',
    companyLogo: 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=100&auto=format&fit=crop&q=80',
    roleTitle: 'Software Consulting Engineer / Network Software',
    jobType: 'Full-Time',
    tier: 'Dream',
    ctc: '₹17.5 LPA',
    location: 'Bengaluru',
    deadline: '2026-11-30',
    driveDate: '2026-12-08',
    postedDate: '2026-11-06',
    description: 'Build automation pipelines, programmable networking tools, and enterprise security configurations for Fortune 500 networks.',
    responsibilities: [
      'Develop Python scripts and REST API integrations for network telemetries.',
      'Troubleshoot complex enterprise multi-cloud connectivity incidents.',
      'Contribute to next-generation software-defined networking (SDN) stacks.'
    ],
    requirements: [
      'Strong grasp of TCP/IP, OSI layers, routing protocols, and Linux CLI.',
      'Scripting ability in Python or Bash.',
      'Good communication and client-facing problem resolution mindset.'
    ],
    skillsRequired: ['Python', 'Networking (TCP/IP)', 'Linux', 'Automation', 'REST APIs'],
    eligibility: {
      minCgpa: 7.0,
      allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication', 'Electrical Engineering'],
      maxBacklogs: 1,
      batchYear: 2026,
      min10thPercentage: 70,
      min12thPercentage: 70
    },
    rounds: ['Technical MCQ + Coding (HackerRank)', 'Technical Round 1', 'Managerial + HR Round'],
    applicantsCount: 165,
    openingsCount: 30,
    isBookmarked: false
  },
  {
    id: 'job_goldman_analyst',
    companyId: 'comp_goldman',
    companyName: 'Goldman Sachs',
    companyLogo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&auto=format&fit=crop&q=80',
    roleTitle: 'New Analyst — Engineering Division',
    jobType: 'Full-Time',
    tier: 'Super Dream',
    ctc: '₹26 LPA',
    location: 'Bengaluru',
    deadline: '2026-12-01',
    driveDate: '2026-12-10',
    postedDate: '2026-11-08',
    description: 'Engineer high-frequency trading platforms, algorithmic pricing engines, risk assessment pipelines, and real-time ledger systems.',
    responsibilities: [
      'Construct microsecond-latency financial trading interfaces.',
      'Maintain resilient data architectures handling billions in transactions daily.',
      'Interface with quantitative strategists and traders.'
    ],
    requirements: [
      'Exceptional algorithmic problem solving and mathematical intuition.',
      'Fluency in Java, C++, or Python.',
      'Knowledge of database concurrency and ACID transactions.'
    ],
    skillsRequired: ['Java', 'C++', 'Data Structures & Algorithms', 'Databases', 'Mathematics'],
    eligibility: {
      minCgpa: 8.2,
      allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Mathematics & Computing'],
      maxBacklogs: 0,
      batchYear: 2026,
      min10thPercentage: 85,
      min12thPercentage: 85
    },
    rounds: ['Aptitude + Math + Coding Test', 'Technical Round I', 'Technical Round II', 'Managing Director Interview'],
    applicantsCount: 198,
    openingsCount: 12,
    isBookmarked: false
  },
  {
    id: 'job_deloitte_analyst',
    companyId: 'comp_deloitte',
    companyName: 'Deloitte USI',
    companyLogo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=100&auto=format&fit=crop&q=80',
    roleTitle: 'Analyst — Technology Consulting',
    jobType: 'Full-Time',
    tier: 'Dream',
    ctc: '₹10.5 LPA',
    location: 'Hyderabad / Pune / Bengaluru',
    deadline: '2026-12-04',
    driveDate: '2026-12-12',
    postedDate: '2026-11-10',
    description: 'Deliver strategic enterprise transformations involving Salesforce, SAP, cloud modernization, and data warehousing for multinational clients.',
    responsibilities: [
      'Translate client business requirements into functional architecture specs.',
      'Build dashboards, automated data ingestion pipelines, and CRM workflows.',
      'Participate in agile sprint ceremonies and executive client demos.'
    ],
    requirements: [
      'Strong logical aptitude, problem-solving, and verbal communication.',
      'Foundational programming knowledge in SQL, Python, or Java.',
      'Adaptability to work with multi-disciplinary global teams.'
    ],
    skillsRequired: ['SQL', 'Python', 'Consulting', 'Agile', 'Communication'],
    eligibility: {
      minCgpa: 6.8,
      allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication', 'Mechanical Engineering', 'Civil Engineering'],
      maxBacklogs: 0,
      batchYear: 2026,
      min10thPercentage: 65,
      min12thPercentage: 65
    },
    rounds: ['Cognitive & Technical MCQ Test', 'Case Study Presentation', 'Partner Interview'],
    applicantsCount: 420,
    openingsCount: 60,
    isBookmarked: false
  },
  {
    id: 'job_amazon_sde',
    companyId: 'comp_amazon',
    companyName: 'Amazon',
    companyLogo: 'https://images.unsplash.com/photo-1523474253246-64e03e530a6c?w=100&auto=format&fit=crop&q=80',
    roleTitle: 'Software Development Engineer I (SDE-1)',
    jobType: 'Full-Time',
    tier: 'Super Dream',
    ctc: '₹30 LPA',
    location: 'Bengaluru / Chennai',
    deadline: '2026-12-06',
    driveDate: '2026-12-15',
    postedDate: '2026-11-12',
    description: 'Invent on behalf of millions of customers worldwide. Design modular backend services for Prime, AWS storage services, or Alexa speech AI.',
    responsibilities: [
      'Author scalable and clean service code adhering to Amazon leadership principles.',
      'Own end-to-end service deployment, monitoring, and operational readiness.',
      'Optimize database queries and caching layers.'
    ],
    requirements: [
      'Fluency in Java, C++, or C#.',
      'Strong proficiency in Object Oriented Design and Systems.',
      'Demonstrated capacity to self-direct and solve ambiguous technical problems.'
    ],
    skillsRequired: ['Java', 'Object-Oriented Design', 'AWS', 'Distributed Systems'],
    eligibility: {
      minCgpa: 8.0,
      allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Data Science'],
      maxBacklogs: 0,
      batchYear: 2026,
      min10thPercentage: 80,
      min12thPercentage: 80
    },
    rounds: ['Amazon OA (Debugging + DSA + Work Styles)', 'Tech Interview 1', 'Tech Interview 2', 'Bar Raiser Round'],
    applicantsCount: 310,
    openingsCount: 25,
    isBookmarked: false
  },
  {
    id: 'job_tcs_digital',
    companyId: 'comp_tcs',
    companyName: 'TCS Digital',
    companyLogo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&auto=format&fit=crop&q=80',
    roleTitle: 'Digital Systems Engineer',
    jobType: 'Full-Time',
    tier: 'Standard',
    ctc: '₹7.5 - ₹9 LPA',
    location: 'Pan-India',
    deadline: '2026-12-10',
    driveDate: '2026-12-18',
    postedDate: '2026-11-14',
    description: 'Work on cutting-edge enterprise platforms utilizing Generative AI, IoT sensors, cyber security, and automated cloud orchestration.',
    responsibilities: [
      'Design RESTful web services and modernize legacy enterprise components.',
      'Implement responsive UI dashboards using modern frameworks.',
      'Execute automated test suites.'
    ],
    requirements: [
      'Knowledge of Java, Python, or C++ with SQL basics.',
      'Good understanding of Software Engineering lifecycle and Git.',
      'Strong analytical and logical reasoning.'
    ],
    skillsRequired: ['Java', 'Python', 'SQL', 'Git', 'Software Engineering'],
    eligibility: {
      minCgpa: 6.5,
      allowedBranches: ['All Engineering Branches'],
      maxBacklogs: 1,
      batchYear: 2026,
      min10thPercentage: 60,
      min12thPercentage: 60
    },
    rounds: ['National Qualifier Test (NQT)', 'Digital Technical Interview', 'HR Round'],
    applicantsCount: 650,
    openingsCount: 100,
    isBookmarked: false
  }
];

export const mockApplications: ApplicationRecord[] = [
  {
    id: 'app_01',
    jobId: 'job_microsoft_swe',
    studentId: 'std_2026_01',
    studentName: 'Aarav Sharma',
    studentRoll: '21BCE1042',
    studentBranch: 'Computer Science and Engineering',
    studentCgpa: 8.84,
    companyName: 'Microsoft',
    roleTitle: 'Software Engineering Intern (Summer 2026) + PPO',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
    appliedDate: '2026-11-10',
    deadline: '2026-11-26',
    status: 'Interview',
    ctc: '₹25 LPA (Post-PPO)',
    lastUpdated: '2026-11-16',
    nextStepTitle: 'Technical Round 2 (DSA & Architecture)',
    nextStepDate: '2026-11-20 at 2:00 PM IST',
    interviewDetails: {
      roundName: 'Technical Round 2: Data Structures & System Architecture',
      scheduledAt: 'Nov 20, 2026 at 02:00 PM IST',
      locationOrLink: 'https://teams.microsoft.com/l/meetup-join/demo-link',
      interviewer: 'Siddharth Rao (Principal Engineering Manager)',
      instructions: 'Please be in a quiet room with a reliable internet connection and working webcam. Have your code editor ready for live pair coding.'
    },
    notes: 'Completed OA (100% test cases) and Technical Round 1 on Binary Search Trees & Concurrency with positive feedback.',
    timeline: [
      { title: 'Application Submitted', date: '2026-11-10', description: 'Resume and academic eligibility verified by university placement cell.', completed: true },
      { title: 'Online Assessment Cleared', date: '2026-11-13', description: 'Scored 100% on Codility algorithmic challenge.', completed: true },
      { title: 'Technical Round 1 Cleared', date: '2026-11-15', description: 'DSA interview on Binary Search Trees & Concurrency approved.', completed: true },
      { title: 'Technical Round 2 Scheduled', date: '2026-11-20', description: 'System architecture and deep DSA problem solving.', completed: false, current: true },
      { title: 'Director AA Round', date: 'Expected Nov 24', description: 'Final leadership and engineering culture evaluation.', completed: false },
      { title: 'Offer Letter Decision', date: 'Expected Nov 28', description: 'Final decision release by university placement office.', completed: false }
    ]
  },
  {
    id: 'app_02',
    jobId: 'job_google_swe',
    studentId: 'std_2026_01',
    studentName: 'Aarav Sharma',
    studentRoll: '21BCE1042',
    studentBranch: 'Computer Science and Engineering',
    studentCgpa: 8.84,
    companyName: 'Google',
    roleTitle: 'Associate Software Engineer (University Graduate)',
    companyLogo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=100&auto=format&fit=crop&q=80',
    appliedDate: '2026-11-12',
    deadline: '2026-11-28',
    status: 'Assessment',
    ctc: '₹28 - ₹32 LPA',
    lastUpdated: '2026-11-15',
    nextStepTitle: 'Google Online Challenge (Coding)',
    nextStepDate: 'Window closes Nov 22, 11:59 PM',
    assessmentLink: 'https://codingcompetitions.withgoogle.com/test-demo',
    notes: 'Resume successfully screened by placement cell verification.',
    timeline: [
      { title: 'Application Submitted', date: '2026-11-12', description: 'Application registered for 2026 University Graduate drive.', completed: true },
      { title: 'Eligibility Validated', date: '2026-11-14', description: 'Passed CGPA (8.84 ≥ 8.0) and branch requirements.', completed: true },
      { title: 'Online Challenge Active', date: '2026-11-16', description: 'Test window open until Nov 22, 11:59 PM.', completed: false, current: true },
      { title: 'Technical Interviews I & II', date: 'Expected Dec 05', description: 'Two rounds of data structures and algorithmic design.', completed: false },
      { title: 'Googliness & Leadership', date: 'Expected Dec 08', description: 'Values alignment and collaboration discussion.', completed: false }
    ]
  },
  {
    id: 'app_03',
    jobId: 'job_cisco_net',
    studentId: 'std_2026_01',
    studentName: 'Aarav Sharma',
    studentRoll: '21BCE1042',
    studentBranch: 'Computer Science and Engineering',
    studentCgpa: 8.84,
    companyName: 'Cisco Systems',
    roleTitle: 'Software Consulting Engineer / Network Software',
    companyLogo: 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=100&auto=format&fit=crop&q=80',
    appliedDate: '2026-11-14',
    deadline: '2026-11-30',
    status: 'Applied',
    ctc: '₹17.5 LPA',
    lastUpdated: '2026-11-14',
    nextStepTitle: 'Eligibility Validation by Placement Cell',
    nextStepDate: 'Expected Nov 23',
    notes: 'Application registered. Awaiting batch release.',
    timeline: [
      { title: 'Application Submitted', date: '2026-11-14', description: 'Application received and queued for placement coordinator audit.', completed: true, current: true },
      { title: 'Placement Office Verification', date: 'Expected Nov 23', description: 'Verification of academic marks and active backlog count.', completed: false },
      { title: 'HackerRank Online Assessment', date: 'Expected Dec 01', description: 'Technical MCQ and Python/Bash coding test.', completed: false }
    ]
  }
];

export const mockNotifications: NotificationItem[] = [
  {
    id: 'notif_1',
    title: 'Microsoft Technical Round 2 Scheduled',
    message: 'Your Technical Round 2 with Microsoft Engineering Team is confirmed for Nov 20, 2:00 PM IST via Teams.',
    timestamp: '2 hours ago',
    type: 'interview_scheduled',
    read: false,
    linkRoute: '/student/applications/app_01'
  },
  {
    id: 'notif_2',
    title: 'Google Online Challenge Link Active',
    message: 'Your Google Online Challenge test link is now active. Please complete the 2 coding questions before Nov 22, 11:59 PM.',
    timestamp: '5 hours ago',
    type: 'job_posted',
    read: false,
    linkRoute: '/student/applications/app_02'
  },
  {
    id: 'notif_3',
    title: 'New Drive: Goldman Sachs Engineering 2026',
    message: 'Goldman Sachs has opened applications for 2026 graduates (₹26 LPA). Check your eligibility now.',
    timestamp: '1 day ago',
    type: 'job_posted',
    read: true,
    linkRoute: '/student/jobs/job_goldman_analyst'
  },
  {
    id: 'notif_4',
    title: 'Profile Readiness: 94% Complete',
    message: 'Your 6th-semester grade sheet verification was approved by Dr. Priya Mehta (Dean Placements).',
    timestamp: '3 days ago',
    type: 'status_changed',
    read: true,
    linkRoute: '/student/profile'
  },
  {
    id: 'notif_5',
    title: 'Campus Placement Orientation Notice',
    message: 'Placement cell mandatory orientation on coding round ethics is scheduled for Friday at University Auditorium.',
    timestamp: '4 days ago',
    type: 'announcement',
    read: true,
    linkRoute: '/student/dashboard'
  }
];

export const mockReports: ReportItem[] = [
  {
    id: 'rep_01',
    title: 'Annual Placement Cohort Summary 2026',
    category: 'Placement Summary',
    generatedDate: '2026-11-17',
    fileSize: '2.4 MB',
    format: 'PDF',
    downloadCount: 42
  },
  {
    id: 'rep_02',
    title: 'Branch-Wise Departmental Placement Rates & CTCs',
    category: 'Branch Analysis',
    generatedDate: '2026-11-16',
    fileSize: '1.1 MB',
    format: 'XLSX',
    downloadCount: 88
  },
  {
    id: 'rep_03',
    title: 'Eligible & Unplaced Candidate Manifest',
    category: 'Eligibility Audit',
    generatedDate: '2026-11-15',
    fileSize: '840 KB',
    format: 'CSV',
    downloadCount: 114
  },
  {
    id: 'rep_04',
    title: 'Recruiter Partner Engagement & Offer Breakdown',
    category: 'Recruiter Manifest',
    generatedDate: '2026-11-14',
    fileSize: '1.8 MB',
    format: 'PDF',
    downloadCount: 35
  }
];

export const mockAdminStats = {
  totalStudents: 1420,
  eligibleStudents: 1260,
  placedStudents: 915,
  placementRate: 72.6,
  averagePackage: '₹12.4 LPA',
  highestPackage: '₹54.2 LPA',
  medianPackage: '₹9.8 LPA',
  totalOffers: 1084,
  participatingCompanies: 138,
  activeDrives: 14,
  upcomingDrives: 8,
  totalApplications: 2480,
  tierBreakdown: {
    superDream: 142,
    dream: 386,
    standard: 556
  },
  applicationDistribution: [
    { status: 'Applied', count: 850, percentage: 34.2, color: '#19B887' },
    { status: 'Under Review', count: 420, percentage: 16.9, color: '#16996D' },
    { status: 'Assessment', count: 380, percentage: 15.3, color: '#102A26' },
    { status: 'Interview', count: 290, percentage: 11.7, color: '#E9A23B' },
    { status: 'Selected', count: 320, percentage: 12.9, color: '#14211F' },
    { status: 'Rejected', count: 220, percentage: 8.9, color: '#DC6464' }
  ],
  applicationsOverTime: [
    { month: 'Jul', count: 180 },
    { month: 'Aug', count: 420 },
    { month: 'Sep', count: 890 },
    { month: 'Oct', count: 1450 },
    { month: 'Nov', count: 2480 }
  ],
  branchStats: [
    { branch: 'Computer Science & Engg', total: 420, placed: 375, percentage: 89.2, avgCtc: '₹16.2 LPA' },
    { branch: 'Information Technology', total: 240, placed: 206, percentage: 85.8, avgCtc: '₹14.8 LPA' },
    { branch: 'Electronics & Comm. Engg', total: 310, placed: 232, percentage: 74.8, avgCtc: '₹10.5 LPA' },
    { branch: 'Electrical & Electronics', total: 200, placed: 124, percentage: 62.0, avgCtc: '₹8.4 LPA' },
    { branch: 'Mechanical Engineering', total: 150, placed: 92, percentage: 61.3, avgCtc: '₹7.2 LPA' },
    { branch: 'Civil Engineering', total: 100, placed: 56, percentage: 56.0, avgCtc: '₹6.5 LPA' }
  ]
};

export const mockStudentRoster = [
  { id: '1', name: 'Aarav Sharma', roll: '21BCE1042', branch: 'CSE', cgpa: 8.84, backlogs: 0, year: 2026, status: 'In Process', profileCompletion: 94, offers: 0, dreamEligible: true, email: 'aarav.sharma@campus.edu' },
  { id: '2', name: 'Tanvi Agarwal', roll: '21BCE1005', branch: 'CSE', cgpa: 9.42, backlogs: 0, year: 2026, status: 'Placed', company: 'Google (₹32 LPA)', profileCompletion: 100, offers: 2, dreamEligible: true, email: 'tanvi.a@campus.edu' },
  { id: '3', name: 'Sneha Kulkarni', roll: '21BIT1019', branch: 'IT', cgpa: 8.65, backlogs: 0, year: 2026, status: 'Placed', company: 'Microsoft (₹25 LPA)', profileCompletion: 96, offers: 1, dreamEligible: true, email: 'sneha.k@campus.edu' },
  { id: '4', name: 'Aditya Verma', roll: '21ECE1084', branch: 'ECE', cgpa: 7.90, backlogs: 0, year: 2026, status: 'In Process', company: '', profileCompletion: 88, offers: 0, dreamEligible: true, email: 'aditya.v@campus.edu' },
  { id: '5', name: 'Pooja Nair', roll: '21BCE1120', branch: 'CSE', cgpa: 9.15, backlogs: 0, year: 2026, status: 'Placed', company: 'Goldman Sachs (₹26 LPA)', profileCompletion: 100, offers: 2, dreamEligible: true, email: 'pooja.n@campus.edu' },
  { id: '6', name: 'Vikram Choudhary', roll: '21ME1032', branch: 'ME', cgpa: 7.20, backlogs: 1, year: 2026, status: 'Placed', company: 'Tata Motors (₹9 LPA)', profileCompletion: 85, offers: 1, dreamEligible: false, email: 'vikram.c@campus.edu' },
  { id: '7', name: 'Divya Reddy', roll: '21BIT1056', branch: 'IT', cgpa: 8.35, backlogs: 0, year: 2026, status: 'In Process', company: '', profileCompletion: 92, offers: 0, dreamEligible: true, email: 'divya.r@campus.edu' },
  { id: '8', name: 'Nikhil Jain', roll: '21EEE1045', branch: 'EEE', cgpa: 6.95, backlogs: 1, year: 2026, status: 'Unplaced', company: '', profileCompletion: 76, offers: 0, dreamEligible: false, email: 'nikhil.j@campus.edu' },
  { id: '9', name: 'Megha Sundaram', roll: '21ECE1102', branch: 'ECE', cgpa: 8.12, backlogs: 0, year: 2026, status: 'Placed', company: 'Cisco (₹17.5 LPA)', profileCompletion: 95, offers: 1, dreamEligible: true, email: 'megha.s@campus.edu' },
  { id: '10', name: 'Rishabh Gupta', roll: '21BCE1204', branch: 'CSE', cgpa: 7.60, backlogs: 0, year: 2026, status: 'In Process', company: '', profileCompletion: 90, offers: 0, dreamEligible: true, email: 'rishabh.g@campus.edu' }
];
