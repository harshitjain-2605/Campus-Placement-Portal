import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, 'career_connect.db');

export const db = new DatabaseSync(DB_PATH);

// Enable foreign keys and WAL mode for reliability
db.exec('PRAGMA foreign_keys = ON;');

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL,
      name TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS students (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      name TEXT NOT NULL,
      roll_number TEXT UNIQUE NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      date_of_birth TEXT,
      address TEXT,
      college TEXT,
      department TEXT,
      branch TEXT,
      degree TEXT,
      semester INTEGER,
      batch_year INTEGER,
      cgpa REAL,
      tenth_percent REAL,
      twelfth_percent REAL,
      active_backlogs INTEGER,
      cleared_backlogs INTEGER,
      career_summary TEXT,
      resume_file_name TEXT,
      resume_upload_date TEXT,
      skills_json TEXT,
      preferred_roles_json TEXT,
      preferred_locations_json TEXT,
      linkedin_url TEXT,
      github_url TEXT,
      portfolio_url TEXT,
      projects_json TEXT,
      certifications_json TEXT,
      placement_status TEXT,
      placed_company TEXT,
      placed_package TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS companies (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      logo TEXT,
      industry TEXT,
      category TEXT,
      tier TEXT,
      website TEXT,
      location TEXT,
      description TEXT,
      about TEXT,
      poc_name TEXT,
      poc_email TEXT,
      poc_phone TEXT,
      total_hired INTEGER DEFAULT 0,
      active_openings INTEGER DEFAULT 0,
      total_applications INTEGER DEFAULT 0,
      status TEXT DEFAULT 'Active',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY,
      company_id TEXT,
      company_name TEXT NOT NULL,
      company_logo TEXT,
      role_title TEXT NOT NULL,
      job_type TEXT NOT NULL,
      tier TEXT NOT NULL,
      ctc TEXT NOT NULL,
      stipend TEXT,
      location TEXT NOT NULL,
      deadline TEXT NOT NULL,
      drive_date TEXT NOT NULL,
      posted_date TEXT NOT NULL,
      description TEXT NOT NULL,
      responsibilities_json TEXT,
      requirements_json TEXT,
      skills_required_json TEXT,
      eligibility_json TEXT NOT NULL,
      rounds_json TEXT,
      applicants_count INTEGER DEFAULT 0,
      openings_count INTEGER DEFAULT 1,
      status TEXT DEFAULT 'Active',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS applications (
      id TEXT PRIMARY KEY,
      job_id TEXT NOT NULL,
      student_id TEXT NOT NULL,
      student_name TEXT,
      student_roll TEXT,
      student_branch TEXT,
      student_cgpa REAL,
      company_name TEXT NOT NULL,
      role_title TEXT NOT NULL,
      company_logo TEXT,
      applied_date TEXT NOT NULL,
      deadline TEXT,
      status TEXT NOT NULL,
      ctc TEXT NOT NULL,
      tier TEXT,
      last_updated TEXT NOT NULL,
      next_step_title TEXT,
      next_step_date TEXT,
      assessment_link TEXT,
      interview_details_json TEXT,
      notes TEXT,
      timeline_json TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      timestamp TEXT NOT NULL,
      type TEXT NOT NULL,
      read INTEGER DEFAULT 0,
      link_route TEXT,
      priority TEXT DEFAULT 'Normal',
      audience TEXT DEFAULT 'All Students',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reports (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      generated_date TEXT NOT NULL,
      file_size TEXT NOT NULL,
      format TEXT NOT NULL,
      download_count INTEGER DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  console.log('[Database] Schema initialized successfully at', DB_PATH);
  seedInitialData();
}

// Seed realistic initial data if empty
function seedInitialData() {
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
  if (userCount > 0) {
    return; // Already seeded
  }

  console.log('[Database] Seeding initial datasets into SQLite database...');

  // 1. Seed Users
  const insertUser = db.prepare(`
    INSERT INTO users (id, email, password_hash, role, name, created_at)
    VALUES (?, ?, ?, ?, ?, datetime('now'))
  `);

  insertUser.run('user_student_1', 'aarav.sharma@apex.edu', 'demo_hash_aarav', 'student', 'Aarav Sharma');
  insertUser.run('user_admin_1', 'priya.sharma@apex.edu', 'demo_hash_admin', 'admin', 'Dr. Priya Sharma');

  // 2. Seed Student (Aarav Sharma)
  const insertStudent = db.prepare(`
    INSERT INTO students (
      id, user_id, name, roll_number, email, phone, college, department, branch, degree,
      semester, batch_year, cgpa, tenth_percent, twelfth_percent, active_backlogs, cleared_backlogs,
      career_summary, resume_file_name, resume_upload_date, skills_json, preferred_roles_json,
      preferred_locations_json, linkedin_url, github_url, portfolio_url, projects_json,
      certifications_json, placement_status, placed_company, placed_package, created_at
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?, ?, ?, datetime('now')
    )
  `);

  insertStudent.run(
    'std_1',
    'user_student_1',
    'Aarav Sharma',
    '21BCE1042',
    'aarav.sharma@apex.edu',
    '+91 98765 43210',
    'Apex Institute of Technology',
    'School of Computer Science & Engineering',
    'Computer Science and Engineering',
    'B.Tech',
    7,
    2026,
    8.84,
    93.5,
    91.8,
    0,
    0,
    'Passionate full-stack developer and distributed systems enthusiast with strong algorithmic problem-solving foundations and real-world microservices experience.',
    'Aarav_Sharma_Resume_2026.pdf',
    '2026-11-10',
    JSON.stringify(['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'Python', 'Algorithms', 'Tailwind CSS']),
    JSON.stringify(['Software Development Engineer', 'Full-Stack Developer', 'Backend Systems Engineer']),
    JSON.stringify(['Bengaluru', 'Hyderabad', 'Pune', 'Remote']),
    'https://linkedin.com/in/aarav-sharma-demo',
    'https://github.com/aarav-sharma-demo',
    'https://aaravsharma.dev',
    JSON.stringify([
      {
        title: 'Distributed Event Bus & Workflow Engine',
        description: 'Engineered high-throughput event streaming pipeline processing 12k msg/sec using Go, Redis Streams, and Docker.',
        technologies: ['Go', 'Redis', 'Docker'],
        link: 'https://github.com/aarav-sharma-demo/event-stream'
      },
      {
        title: 'Automated Code Review Linter Service',
        description: 'Built GitHub webhook integration providing automated static AST analysis and automated PR performance checks.',
        technologies: ['TypeScript', 'Node.js', 'PostgreSQL'],
        link: 'https://github.com/aarav-sharma-demo/code-linter'
      }
    ]),
    JSON.stringify([
      { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2025' },
      { name: 'Meta Full-Stack Engineer Professional', issuer: 'Coursera / Meta', year: '2024' }
    ]),
    'In Process',
    null,
    null
  );

  // Seed remaining 9 students in the roster
  const otherStudents = [
    { id: 'std_2', name: 'Riya Sen', roll: '21BCE1088', branch: 'Computer Science and Engineering', cgpa: 9.24, backlogs: 0, status: 'Placed', placedCompany: 'Google', placedPackage: '₹32 LPA' },
    { id: 'std_3', name: 'Kunal Patel', roll: '21BIT1015', branch: 'Information Technology', cgpa: 8.42, backlogs: 0, status: 'In Process' },
    { id: 'std_4', name: 'Sneha Rao', roll: '21ECE1002', branch: 'Electronics and Communication', cgpa: 8.71, backlogs: 0, status: 'In Process' },
    { id: 'std_5', name: 'Devendra Joshi', roll: '21BCE1140', branch: 'Computer Science and Engineering', cgpa: 7.65, backlogs: 1, status: 'Not Placed' },
    { id: 'std_6', name: 'Ananya Verma', roll: '21BIT1064', branch: 'Information Technology', cgpa: 8.95, backlogs: 0, status: 'In Process' },
    { id: 'std_7', name: 'Vikram Singh', roll: '21EEE1019', branch: 'Electrical and Electronics', cgpa: 7.88, backlogs: 0, status: 'Not Placed' },
    { id: 'std_8', name: 'Pooja Nair', roll: '21BCE1073', branch: 'Computer Science and Engineering', cgpa: 9.12, backlogs: 0, status: 'Placed', placedCompany: 'Microsoft', placedPackage: '₹28 LPA' },
    { id: 'std_9', name: 'Tanmay Kulkarni', roll: '21MEC1031', branch: 'Mechanical Engineering', cgpa: 7.45, backlogs: 0, status: 'Not Placed' },
    { id: 'std_10', name: 'Ishita Kapoor', roll: '21CIV1008', branch: 'Civil Engineering', cgpa: 7.92, backlogs: 0, status: 'Not Placed' }
  ];

  for (const s of otherStudents) {
    insertStudent.run(
      s.id,
      `user_${s.id}`,
      s.name,
      s.roll,
      `${s.name.toLowerCase().replace(' ', '.')}@apex.edu`,
      '+91 98000 00000',
      'Apex Institute of Technology',
      'School of Engineering',
      s.branch,
      'B.Tech',
      7,
      2026,
      s.cgpa,
      88.0,
      87.5,
      s.backlogs,
      0,
      'Pre-final year engineering student preparing for campus recruitment drives.',
      'resume.pdf',
      '2026-11-01',
      JSON.stringify(['Data Structures', 'C++', 'Java', 'SQL']),
      JSON.stringify(['Software Engineer']),
      JSON.stringify(['Bengaluru']),
      '',
      '',
      '',
      '[]',
      '[]',
      s.status,
      s.placedCompany || null,
      s.placedPackage || null
    );
  }

  // 3. Seed Companies
  const insertComp = db.prepare(`
    INSERT INTO companies (
      id, name, logo, industry, category, tier, website, location, description, about,
      poc_name, poc_email, poc_phone, total_hired, active_openings, total_applications, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `);

  const mockCompanies = [
    {
      id: 'comp_1',
      name: 'Google',
      logo: 'https://www.google.com/favicon.ico',
      industry: 'Technology',
      category: 'Tech',
      tier: 'Super Dream',
      website: 'https://careers.google.com',
      location: 'Bengaluru / Hyderabad',
      description: 'Global technology leader in search, cloud computing, artificial intelligence, and operating systems.',
      about: 'Google is a global tech leader organizing the world’s information and making it universally accessible and useful.',
      pocName: 'Ananya Deshmukh',
      pocEmail: 'university-apac@google.com',
      pocPhone: '+91 80 6721 8000',
      totalHired: 42,
      activeOpenings: 2,
      totalApplications: 418
    },
    {
      id: 'comp_2',
      name: 'Microsoft',
      logo: 'https://www.microsoft.com/favicon.ico',
      industry: 'Technology',
      category: 'Tech',
      tier: 'Super Dream',
      website: 'https://careers.microsoft.com',
      location: 'Hyderabad / Noida / Bengaluru',
      description: 'Global pioneer in cloud infrastructure, developer tools, AI innovations, enterprise software, and consumer hardware.',
      about: 'Microsoft’s mission is to empower every person and organization on the planet to achieve more.',
      pocName: 'Rajesh Varma',
      pocEmail: 'campus-india@microsoft.com',
      pocPhone: '+91 40 6695 0000',
      totalHired: 58,
      activeOpenings: 1,
      totalApplications: 512
    },
    {
      id: 'comp_3',
      name: 'Amazon',
      logo: 'https://www.amazon.com/favicon.ico',
      industry: 'Technology',
      category: 'Tech',
      tier: 'Super Dream',
      website: 'https://amazon.jobs',
      location: 'Bengaluru / Chennai / Hyderabad',
      description: 'Global powerhouse in e-commerce, cloud computing with AWS, streaming, and cutting-edge robotics automation.',
      about: 'Earth’s most customer-centric company, constantly pushing the boundaries of technology.',
      pocName: 'Meera Iyer',
      pocEmail: 'apac-campus@amazon.com',
      pocPhone: '+91 80 4197 0000',
      totalHired: 64,
      activeOpenings: 1,
      totalApplications: 560
    },
    {
      id: 'comp_4',
      name: 'Cisco Systems',
      logo: 'https://www.cisco.com/favicon.ico',
      industry: 'Technology',
      category: 'Tech',
      tier: 'Dream',
      website: 'https://jobs.cisco.com',
      location: 'Bengaluru',
      description: 'Worldwide leader in networking hardware, cybersecurity, cloud observability, and collaboration technologies.',
      about: 'Cisco securely connects everything to make anything possible across enterprise networks.',
      pocName: 'Arjun Nambiar',
      pocEmail: 'university-india@cisco.com',
      pocPhone: '+91 80 4426 0000',
      totalHired: 48,
      activeOpenings: 1,
      totalApplications: 340
    },
    {
      id: 'comp_5',
      name: 'Goldman Sachs',
      logo: 'https://www.goldmansachs.com/favicon.ico',
      industry: 'Fintech & Banking',
      category: 'Finance',
      tier: 'Super Dream',
      website: 'https://goldmansachs.com/careers',
      location: 'Bengaluru / Hyderabad',
      description: 'Leading global investment banking, securities, asset management, and financial technology firm.',
      about: 'World-renowned financial enterprise driving innovation in quantitative trading and banking tech.',
      pocName: 'Sneha Kapoor',
      pocEmail: 'campusrecruiting-india@gs.com',
      pocPhone: '+91 80 4127 7000',
      totalHired: 28,
      activeOpenings: 1,
      totalApplications: 285
    },
    {
      id: 'comp_6',
      name: 'Deloitte',
      logo: 'https://www.deloitte.com/favicon.ico',
      industry: 'Management Consulting',
      category: 'Consulting',
      tier: 'Dream',
      website: 'https://deloitte.com/careers',
      location: 'Hyderabad / Bengaluru / Gurugram',
      description: 'World-leading professional services organization delivering audit, consulting, financial advisory, and risk management.',
      about: 'Deloitte drives impact that matters for leading global enterprises and innovative startups.',
      pocName: 'Karan Mehra',
      pocEmail: 'campus-deloitte-usi@deloitte.com',
      pocPhone: '+91 40 6762 1000',
      totalHired: 85,
      activeOpenings: 1,
      totalApplications: 620
    },
    {
      id: 'comp_7',
      name: 'Oracle',
      logo: 'https://www.oracle.com/favicon.ico',
      industry: 'Technology',
      category: 'Tech',
      tier: 'Dream',
      website: 'https://oracle.com/careers',
      location: 'Bengaluru / Hyderabad',
      description: 'Pioneer in enterprise database architecture, cloud infrastructure (OCI), and comprehensive enterprise applications.',
      about: 'Oracle provides organizations with building blocks to manage data and build cloud apps.',
      pocName: 'Sanjay Dutt',
      pocEmail: 'campus-recruiting@oracle.com',
      pocPhone: '+91 80 4108 0000',
      totalHired: 38,
      activeOpenings: 1,
      totalApplications: 310
    }
  ];

  for (const c of mockCompanies) {
    insertComp.run(
      c.id, c.name, c.logo, c.industry, c.category, c.tier, c.website, c.location,
      c.description, c.about, c.pocName, c.pocEmail, c.pocPhone, c.totalHired,
      c.activeOpenings, c.totalApplications, 'Active'
    );
  }

  // 4. Seed Jobs
  const insertJob = db.prepare(`
    INSERT INTO jobs (
      id, company_id, company_name, company_logo, role_title, job_type, tier, ctc, stipend,
      location, deadline, drive_date, posted_date, description, responsibilities_json,
      requirements_json, skills_required_json, eligibility_json, rounds_json, applicants_count,
      openings_count, status, created_at
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?, datetime('now')
    )
  `);

  const mockJobs = [
    {
      id: 'job_google_swe',
      companyId: 'comp_1',
      companyName: 'Google',
      companyLogo: 'https://www.google.com/favicon.ico',
      roleTitle: 'Software Engineer — University Graduate',
      jobType: 'Full-Time',
      tier: 'Super Dream',
      ctc: '₹32.5 LPA',
      location: 'Bengaluru / Hyderabad',
      deadline: '2026-12-10',
      driveDate: '2026-12-18',
      postedDate: '2026-11-01',
      description: 'Build large-scale distributed systems and collaborate with world-class engineers on next-generation search, AI, and cloud products.',
      responsibilities: [
        'Design and deploy scalable microservices handling millions of requests per second',
        'Analyze and optimize software performance, latency, and resource utilization',
        'Collaborate across cross-functional engineering teams using modern DevOps practices'
      ],
      requirements: [
        'Solid programming foundation in C++, Java, Python, or Go',
        'Strong knowledge of algorithms, data structures, and computer science fundamentals',
        'Good understanding of operating systems, networking, and distributed systems'
      ],
      skillsRequired: ['C++', 'Python', 'Algorithms', 'Distributed Systems', 'Data Structures'],
      eligibility: {
        minCgpa: 8.0,
        allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication'],
        maxBacklogs: 0,
        batchYear: 2026,
        min10thPercentage: 75,
        min12thPercentage: 75
      },
      rounds: ['Online Assessment (HackerRank)', 'Technical Round 1: Algorithms', 'Technical Round 2: System Design', 'Googleyness & Leadership'],
      applicantsCount: 142,
      openingsCount: 15
    },
    {
      id: 'job_msft_swe',
      companyId: 'comp_2',
      companyName: 'Microsoft',
      companyLogo: 'https://www.microsoft.com/favicon.ico',
      roleTitle: 'Software Engineer',
      jobType: 'Full-Time',
      tier: 'Super Dream',
      ctc: '₹28 LPA',
      location: 'Hyderabad / Bengaluru / Noida',
      deadline: '2026-12-12',
      driveDate: '2026-12-20',
      postedDate: '2026-11-03',
      description: 'Design and develop cloud-native services for Microsoft Azure and Microsoft 365 serving over a billion users daily.',
      responsibilities: [
        'Architect high-reliability cloud services on Azure with automated CI/CD pipelines',
        'Implement robust APIs adhering to strict enterprise security standards',
        'Engage in peer code reviews, architectural design docs, and test automation'
      ],
      requirements: [
        'Proficiency in C#, Java, C++, or TypeScript with solid object-oriented design skills',
        'Demonstrated ability to write clean, maintainable, and well-tested code',
        'Familiarity with cloud platforms and containerization tools'
      ],
      skillsRequired: ['C#', 'Java', 'Azure', 'TypeScript', 'Data Structures', 'Microservices'],
      eligibility: {
        minCgpa: 7.5,
        allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication', 'Electrical and Electronics'],
        maxBacklogs: 0,
        batchYear: 2026,
        min10thPercentage: 70,
        min12thPercentage: 70
      },
      rounds: ['Codility Coding Assessment', 'Technical Round 1: Data Structures', 'Technical Round 2: Problem Solving', 'AA (As Appropriate) Director Round'],
      applicantsCount: 198,
      openingsCount: 20
    },
    {
      id: 'job_amazon_sde',
      companyId: 'comp_3',
      companyName: 'Amazon',
      companyLogo: 'https://www.amazon.com/favicon.ico',
      roleTitle: 'Software Development Engineer I',
      jobType: 'Full-Time',
      tier: 'Super Dream',
      ctc: '₹29.5 LPA',
      location: 'Bengaluru / Hyderabad',
      deadline: '2026-12-14',
      driveDate: '2026-12-22',
      postedDate: '2026-11-05',
      description: 'Work at the frontier of high-availability cloud infrastructure and global retail systems using AWS and scalable architecture.',
      responsibilities: [
        'Build features that power Amazon retail, payments, and global logistics systems',
        'Participate in design discussions and on-call operational reviews',
        'Contribute to open-source libraries and internal developer productivity tools'
      ],
      requirements: [
        'Strong computer science fundamentals with emphasis on OOD and problem-solving',
        'Experience with relational or NoSQL databases',
        'Demonstrated alignment with Amazon Leadership Principles'
      ],
      skillsRequired: ['Java', 'Python', 'AWS', 'System Design', 'SQL', 'Algorithms'],
      eligibility: {
        minCgpa: 7.5,
        allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication'],
        maxBacklogs: 0,
        batchYear: 2026,
        min10thPercentage: 70,
        min12thPercentage: 70
      },
      rounds: ['Online Assessment 1 (Debugging & Code)', 'Online Assessment 2 (Work Styles)', 'Virtual Technical Round 1', 'Virtual Technical Round 2', 'Bar Raiser Round'],
      applicantsCount: 215,
      openingsCount: 25
    },
    {
      id: 'job_cisco_sre',
      companyId: 'comp_4',
      companyName: 'Cisco Systems',
      companyLogo: 'https://www.cisco.com/favicon.ico',
      roleTitle: 'Site Reliability & Cloud Engineer',
      jobType: 'Full-Time',
      tier: 'Dream',
      ctc: '₹17.5 LPA',
      location: 'Bengaluru',
      deadline: '2026-12-08',
      driveDate: '2026-12-16',
      postedDate: '2026-11-04',
      description: 'Drive reliability, automation, and observability across hybrid cloud networks and mission-critical enterprise systems.',
      responsibilities: [
        'Automate deployment pipelines and telemetry monitors using Kubernetes and Prometheus',
        'Troubleshoot network protocols, microservice anomalies, and distributed traces',
        'Create chaos engineering experiments to harden cloud infrastructure resiliency'
      ],
      requirements: [
        'Hands-on experience with Linux systems, shell scripting, and container orchestration',
        'Understanding of TCP/IP, DNS, load balancing, and network security',
        'Fluency in Python or Go for infrastructure automation'
      ],
      skillsRequired: ['Linux', 'Kubernetes', 'Python', 'Networking', 'Docker', 'Prometheus'],
      eligibility: {
        minCgpa: 7.0,
        allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication', 'Electrical and Electronics'],
        maxBacklogs: 1,
        batchYear: 2026,
        min10thPercentage: 65,
        min12thPercentage: 65
      },
      rounds: ['Online Aptitude & Code Test', 'Technical Interview 1 (Networks & OS)', 'Technical Interview 2 (Automation & Cloud)', 'Managerial & HR Round'],
      applicantsCount: 165,
      openingsCount: 18
    },
    {
      id: 'job_gs_analyst',
      companyId: 'comp_5',
      companyName: 'Goldman Sachs',
      companyLogo: 'https://www.goldmansachs.com/favicon.ico',
      roleTitle: 'Engineering Analyst',
      jobType: 'Full-Time',
      tier: 'Super Dream',
      ctc: '₹26 LPA',
      location: 'Bengaluru / Hyderabad',
      deadline: '2026-12-05',
      driveDate: '2026-12-14',
      postedDate: '2026-11-02',
      description: 'Engineer high-frequency trading platforms, financial quantitative analytics engines, and ultra-secure global payment systems.',
      responsibilities: [
        'Develop latency-sensitive software for trade settlement and risk management',
        'Design data analysis pipelines consuming real-time market data feeds',
        'Ensure full compliance with international banking security standards'
      ],
      requirements: [
        'Outstanding mathematical, quantitative, and analytical aptitude',
        'Strong proficiency in Java, C++, or Python with focus on memory management',
        'Interest in financial markets, equities, and algorithmic trading'
      ],
      skillsRequired: ['Java', 'C++', 'Algorithms', 'Mathematics', 'SQL', 'Financial Systems'],
      eligibility: {
        minCgpa: 8.0,
        allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication', 'Electrical and Electronics'],
        maxBacklogs: 0,
        batchYear: 2026,
        min10thPercentage: 80,
        min12thPercentage: 80
      },
      rounds: ['Hackerrank Aptitude & Math Test', 'Technical Round 1: Algorithms & Data Structures', 'Technical Round 2: Design & Quant', 'Superday Leadership Round'],
      applicantsCount: 110,
      openingsCount: 12
    },
    {
      id: 'job_deloitte_consultant',
      companyId: 'comp_6',
      companyName: 'Deloitte',
      companyLogo: 'https://www.deloitte.com/favicon.ico',
      roleTitle: 'Associate Solution Advisor (Tech Consulting)',
      jobType: 'Full-Time',
      tier: 'Dream',
      ctc: '₹12.5 LPA',
      location: 'Hyderabad / Bengaluru / Gurugram',
      deadline: '2026-12-15',
      driveDate: '2026-12-23',
      postedDate: '2026-11-06',
      description: 'Advise Fortune 500 clients on digital transformation, enterprise cloud adoption, cybersecurity, and modern analytics.',
      responsibilities: [
        'Analyze business processes and architect modern ERP/CRM integrations',
        'Implement cloud solutions using Salesforce, SAP, or ServiceNow',
        'Prepare executive presentations and business impact reports'
      ],
      requirements: [
        'Excellent verbal communication, presentation, and team collaboration skills',
        'Familiarity with SQL, data visualization tools (PowerBI/Tableau), and cloud basics',
        'Structured problem-solving and business case methodology'
      ],
      skillsRequired: ['SQL', 'Cloud Basics', 'Business Analysis', 'Communication', 'Python'],
      eligibility: {
        minCgpa: 6.5,
        allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication', 'Electrical and Electronics', 'Mechanical Engineering', 'Civil Engineering'],
        maxBacklogs: 1,
        batchYear: 2026,
        min10thPercentage: 65,
        min12thPercentage: 65
      },
      rounds: ['Cognitive & Technical Assessment', 'Group Discussion / Case Study', 'Technical Interview', 'Partner Fitment Round'],
      applicantsCount: 310,
      openingsCount: 40
    },
    {
      id: 'job_oracle_cloud',
      companyId: 'comp_7',
      companyName: 'Oracle',
      companyLogo: 'https://www.oracle.com/favicon.ico',
      roleTitle: 'Cloud Applications Developer',
      jobType: 'Full-Time',
      tier: 'Dream',
      ctc: '₹16 LPA',
      location: 'Bengaluru / Hyderabad',
      deadline: '2026-12-18',
      driveDate: '2026-12-28',
      postedDate: '2026-11-07',
      description: 'Build enterprise-grade SaaS applications running on Oracle Cloud Infrastructure (OCI).',
      responsibilities: [
        'Develop resilient REST services connecting OCI database systems',
        'Write robust unit, integration, and performance benchmarks',
        'Support multi-tenant deployments and automated zero-downtime rollouts'
      ],
      requirements: [
        'Proficiency in Java, Spring Boot, and relational SQL databases',
        'Basic familiarity with RESTful design principles and container concepts',
        'Strong problem-solving orientation and collaborative mindset'
      ],
      skillsRequired: ['Java', 'Spring Boot', 'SQL', 'REST APIs', 'Cloud Computing'],
      eligibility: {
        minCgpa: 7.0,
        allowedBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication'],
        maxBacklogs: 0,
        batchYear: 2026,
        min10thPercentage: 70,
        min12thPercentage: 70
      },
      rounds: ['Oracle Proctored Test', 'Technical Round 1: Java & SQL', 'Technical Round 2: Architecture', 'HR Interview'],
      applicantsCount: 175,
      openingsCount: 16
    }
  ];

  for (const j of mockJobs) {
    insertJob.run(
      j.id, j.companyId, j.companyName, j.companyLogo, j.roleTitle, j.jobType, j.tier, j.ctc,
      null, j.location, j.deadline, j.driveDate, j.postedDate, j.description,
      JSON.stringify(j.responsibilities), JSON.stringify(j.requirements),
      JSON.stringify(j.skillsRequired), JSON.stringify(j.eligibility),
      JSON.stringify(j.rounds), j.applicantsCount, j.openingsCount, 'Active'
    );
  }

  // 5. Seed Applications for Aarav Sharma
  const insertApp = db.prepare(`
    INSERT INTO applications (
      id, job_id, student_id, student_name, student_roll, student_branch, student_cgpa,
      company_name, role_title, company_logo, applied_date, deadline, status, ctc, tier,
      last_updated, next_step_title, next_step_date, assessment_link, interview_details_json,
      notes, timeline_json, created_at
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?, datetime('now')
    )
  `);

  const mockApps = [
    {
      id: 'app_1',
      jobId: 'job_msft_swe',
      studentId: 'std_1',
      studentName: 'Aarav Sharma',
      studentRoll: '21BCE1042',
      studentBranch: 'Computer Science and Engineering',
      studentCgpa: 8.84,
      companyName: 'Microsoft',
      roleTitle: 'Software Engineer',
      companyLogo: 'https://www.microsoft.com/favicon.ico',
      appliedDate: '2026-11-04',
      status: 'Interview',
      ctc: '₹28 LPA',
      tier: 'Super Dream',
      lastUpdated: '2026-11-18',
      nextStepTitle: 'Virtual Technical Round 2',
      nextStepDate: '2026-11-25 10:00 AM',
      interviewDetails: {
        roundName: 'Technical Round 2: Data Structures & System Architecture',
        scheduledAt: 'Nov 25, 2026, 10:00 AM IST',
        locationOrLink: 'https://teams.microsoft.com/join/demo-interview-room-402',
        interviewer: 'Vikram Mehta (Principal Software Engineering Lead, Azure Core)',
        instructions: 'Please be in a quiet room with a working webcam, IDE, and high-speed internet. Screen sharing will be required.'
      },
      timeline: [
        { title: 'Application Submitted', date: '2026-11-04', description: 'Application successfully registered through Career Connect.', completed: true },
        { title: 'Eligibility Verified', date: '2026-11-05', description: 'Criteria cross-referenced: CGPA 8.84 ≥ 7.5, 0 backlogs, CSE department.', completed: true },
        { title: 'Codility Online Assessment', date: '2026-11-10', description: 'Scored 98th percentile on algorithmic assessment.', completed: true },
        { title: 'Technical Interview Round 1', date: '2026-11-16', description: 'Cleared algorithmic problem-solving and memory-optimization interview.', completed: true },
        { title: 'Technical Interview Round 2', date: '2026-11-25', description: 'Scheduled: Live coding and distributed system architectural review.', completed: false, current: true },
        { title: 'Final Decision & Offer', date: 'Pending', description: 'Final placement offer and compensation package letter.', completed: false }
      ]
    },
    {
      id: 'app_2',
      jobId: 'job_google_swe',
      studentId: 'std_1',
      studentName: 'Aarav Sharma',
      studentRoll: '21BCE1042',
      studentBranch: 'Computer Science and Engineering',
      studentCgpa: 8.84,
      companyName: 'Google',
      roleTitle: 'Software Engineer — University Graduate',
      companyLogo: 'https://www.google.com/favicon.ico',
      appliedDate: '2026-11-02',
      status: 'Assessment',
      ctc: '₹32.5 LPA',
      tier: 'Super Dream',
      lastUpdated: '2026-11-15',
      nextStepTitle: 'Online Coding Challenge',
      nextStepDate: '2026-11-28 06:00 PM',
      assessmentLink: 'https://hackerrank.com/google-campus-drive-2026',
      timeline: [
        { title: 'Application Submitted', date: '2026-11-02', description: 'Candidacy submitted and verified by placement directorate.', completed: true },
        { title: 'Shortlisted for Assessment', date: '2026-11-12', description: 'Shortlisted based on 8.84 CGPA and technical profile score.', completed: true },
        { title: 'HackerRank Online Assessment', date: '2026-11-28', description: 'Upcoming 90-minute algorithmic test.', completed: false, current: true },
        { title: 'Technical Rounds', date: 'Pending', description: 'Interviews with Google software engineers.', completed: false }
      ]
    },
    {
      id: 'app_3',
      jobId: 'job_cisco_sre',
      studentId: 'std_1',
      studentName: 'Aarav Sharma',
      studentRoll: '21BCE1042',
      studentBranch: 'Computer Science and Engineering',
      studentCgpa: 8.84,
      companyName: 'Cisco Systems',
      roleTitle: 'Site Reliability & Cloud Engineer',
      companyLogo: 'https://www.cisco.com/favicon.ico',
      appliedDate: '2026-11-05',
      status: 'Under Review',
      ctc: '₹17.5 LPA',
      tier: 'Dream',
      lastUpdated: '2026-11-06',
      nextStepTitle: 'Resume Screening',
      nextStepDate: '2026-11-30',
      timeline: [
        { title: 'Application Registered', date: '2026-11-05', description: 'Application registered with Cisco university recruiting team.', completed: true },
        { title: 'Technical Resume Screening', date: 'In Progress', description: 'Cisco recruiting committee reviewing profile and ATS credentials.', completed: false, current: true }
      ]
    }
  ];

  for (const a of mockApps) {
    insertApp.run(
      a.id, a.jobId, a.studentId, a.studentName, a.studentRoll, a.studentBranch, a.studentCgpa,
      a.companyName, a.roleTitle, a.companyLogo, a.appliedDate, null, a.status, a.ctc, a.tier,
      a.lastUpdated, a.nextStepTitle || null, a.nextStepDate || null, a.assessmentLink || null,
      a.interviewDetails ? JSON.stringify(a.interviewDetails) : null,
      null, JSON.stringify(a.timeline)
    );
  }

  // 6. Seed Notifications
  const insertNotif = db.prepare(`
    INSERT INTO notifications (id, user_id, title, message, timestamp, type, read, link_route, priority, audience, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `);

  insertNotif.run('notif_1', 'user_student_1', 'Interview Invitation: Microsoft Azure', 'Your Technical Round 2 has been scheduled for Nov 25, 2026 at 10:00 AM IST. Please check meeting link and details.', '2 hours ago', 'interview_scheduled', 0, '/student/applications/app_1', 'Urgent', 'Candidate Aarav Sharma');
  insertNotif.run('notif_2', 'user_student_1', 'Assessment Link Released: Google SWE', 'Your 90-minute HackerRank assessment window opens Nov 28 at 06:00 PM IST.', '1 day ago', 'shortlisted', 0, '/student/applications/app_2', 'High', 'Shortlisted Google Cohort');
  insertNotif.run('notif_3', 'user_student_1', 'New Super Dream Drive: Amazon SDE', 'Amazon has published 25 software engineering openings (₹29.5 LPA). Registrations close Dec 14.', '3 days ago', 'job_posted', 1, '/student/jobs/job_amazon_sde', 'Normal', 'All Eligible Students');
  insertNotif.run('notif_4', 'user_student_1', 'Placement Policy Reminder: One-Offer Rule', 'Students holding a standard offer may apply for up to two Dream or Super Dream tier opportunities.', '5 days ago', 'announcement', 1, '/student/settings', 'Normal', 'All Registered Students');

  // 7. Seed Reports
  const insertReport = db.prepare(`
    INSERT INTO reports (id, title, category, generated_date, file_size, format, download_count, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `);

  insertReport.run('rep_1', 'NAAC Criterion 5.2.1 Placement Audit 2026', 'Compliance & NIRF', '2026-11-18', '2.4 MB', 'PDF', 14);
  insertReport.run('rep_2', 'Department-wise CTC & Offer Distribution 2026', 'Branch Analysis', '2026-11-15', '840 KB', 'XLSX', 28);
  insertReport.run('rep_3', 'Corporate Partner Conversion Funnel (Tier 1)', 'Company Hiring', '2026-11-12', '1.1 MB', 'CSV', 35);
  insertReport.run('rep_4', 'NIRF India Rankings 2026 Student Progression', 'Compliance & NIRF', '2026-11-05', '3.8 MB', 'PDF', 42);

  // 8. Seed Directorate Settings
  const insertSetting = db.prepare(`
    INSERT INTO settings (key, value) VALUES (?, ?)
  `);

  insertSetting.run('dreamCgpa', '7.5');
  insertSetting.run('superDreamCgpa', '8.5');
  insertSetting.run('superDreamCtc', '18');
  insertSetting.run('oneOfferRule', 'true');
  insertSetting.run('allowDreamUpgrade', 'true');
  insertSetting.run('allowSuperDreamUpgrade', 'true');
  insertSetting.run('strictZeroBacklog', 'true');
  insertSetting.run('deanName', 'Dr. Priya Sharma');
  insertSetting.run('placementEmail', 'director.placements@apexuniversity.edu');
  insertSetting.run('helpline', '+91 11 2659 1000');
  insertSetting.run('officeLocation', 'Block 3, Directorate of Career Advancement, Apex University');

  console.log('[Database] Seed completed successfully: 2 users, 10 students, 7 companies, 7 jobs, 3 applications, 4 notifications, 4 reports.');
}
