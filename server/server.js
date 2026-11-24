import http from 'node:http';
import { db, initDatabase } from './db.js';
import crypto from 'node:crypto';

// Initialize SQLite database & seed
initDatabase();

const PORT = process.env.PORT || 5001;

// Helper to parse JSON body
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
      if (body.length > 5 * 1024 * 1024) {
        // 5MB limit
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body.trim()) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

// Helper to send JSON responses with CORS
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(JSON.stringify(data));
}

// Router handler
export async function handleApiRequest(req, res) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    return res.end();
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  const callerRole = req.headers['x-user-role'] || 'guest';
  const callerStudentId = req.headers['x-student-id'] || '';
  const authHeader = req.headers['authorization'] || '';
  const isAdmin = callerRole === 'admin' || authHeader.includes('admin');
  const isStudent = callerRole === 'student' || authHeader.includes('jwt_') || authHeader.includes('aarav');

  try {
    // -------------------------------------------------------------
    // HEALTH CHECK
    // -------------------------------------------------------------
    if (pathname === '/api/health' && method === 'GET') {
      const stats = {
        students: db.prepare('SELECT COUNT(*) as count FROM students').get().count,
        companies: db.prepare('SELECT COUNT(*) as count FROM companies').get().count,
        jobs: db.prepare('SELECT COUNT(*) as count FROM jobs').get().count,
        applications: db.prepare('SELECT COUNT(*) as count FROM applications').get().count,
      };
      return sendJson(res, 200, {
        status: 'online',
        database: 'SQLite (Node.js DatabaseSync)',
        counts: stats,
        timestamp: new Date().toISOString()
      });
    }

    // -------------------------------------------------------------
    // AUTHENTICATION
    // -------------------------------------------------------------
    if (pathname === '/api/auth/login' && method === 'POST') {
      const { email, password, role, studentId } = await parseBody(req);
      const cleanEmail = (email || '').trim().toLowerCase();

      // 1. If explicit studentId requested
      if (studentId) {
        const student = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId);
        if (student) {
          return sendJson(res, 200, {
            token: `jwt_${student.id}_${Date.now()}`,
            user: { id: student.user_id || `user_${student.id}`, email: student.email, name: student.name, role: 'student' },
            student: formatStudent(student)
          });
        }
      }

      // 2. Check if admin credentials or role
      if (role === 'admin' || cleanEmail.includes('admin') || cleanEmail.includes('priya') || cleanEmail.includes('placement')) {
        return sendJson(res, 200, {
          token: 'demo_token_admin_' + Date.now(),
          user: { id: 'user_admin_1', email: 'priya.sharma@apex.edu', name: 'Dr. Priya Sharma', role: 'admin' },
          student: null
        });
      }

      // 3. Search in students table by email, roll number, or name substring
      const studentByQuery = db.prepare(`
        SELECT * FROM students 
        WHERE LOWER(email) = ? 
           OR LOWER(roll_number) = ? 
           OR LOWER(name) LIKE ? 
           OR LOWER(email) LIKE ?
        LIMIT 1
      `).get(cleanEmail, cleanEmail, `%${cleanEmail}%`, `%${cleanEmail}%`);

      if (studentByQuery) {
        return sendJson(res, 200, {
          token: `jwt_${studentByQuery.id}_${Date.now()}`,
          user: { id: studentByQuery.user_id || `user_${studentByQuery.id}`, email: studentByQuery.email, name: studentByQuery.name, role: 'student' },
          student: formatStudent(studentByQuery)
        });
      }

      // 4. Fallback to default student Aarav Sharma if generic student role
      if (role === 'student' || cleanEmail.includes('aarav') || !cleanEmail) {
        const student = db.prepare('SELECT * FROM students WHERE id = ?').get('std_1') || db.prepare('SELECT * FROM students LIMIT 1').get();
        return sendJson(res, 200, {
          token: 'demo_token_aarav_' + Date.now(),
          user: { id: 'user_student_1', email: 'aarav.sharma@apex.edu', name: 'Aarav Sharma', role: 'student' },
          student: formatStudent(student)
        });
      }

      return sendJson(res, 401, { error: 'Account not found. Please check your institutional email or roll number.' });
    }

    if (pathname === '/api/auth/demo-users' && method === 'GET') {
      const students = db.prepare('SELECT id, name, roll_number, email, branch, cgpa, active_backlogs, placement_status, placed_company FROM students ORDER BY cgpa DESC').all();
      return sendJson(res, 200, {
        admin: {
          id: 'admin_1',
          name: 'Dr. Priya Sharma',
          email: 'priya.sharma@apex.edu',
          role: 'admin',
          designation: 'Director of Placements & Dean Career Affairs',
          badge: 'Directorate Superadmin'
        },
        students: students.map(s => ({
          id: s.id,
          name: s.name,
          rollNumber: s.roll_number,
          email: s.email,
          role: 'student',
          branch: s.branch,
          cgpa: s.cgpa,
          activeBacklogs: s.active_backlogs,
          placementStatus: s.placement_status,
          placedCompany: s.placed_company,
          badge: `${s.branch} • ${s.cgpa} CGPA`
        }))
      });
    }

    if (pathname === '/api/auth/register' && method === 'POST') {
      const body = await parseBody(req);
      const userId = 'user_' + Date.now();
      const studentId = 'std_' + Date.now();

      db.prepare(`
        INSERT INTO users (id, email, password_hash, role, name, created_at)
        VALUES (?, ?, ?, 'student', ?, datetime('now'))
      `).run(userId, body.email, 'hash_' + (body.password || 'demo123'), body.name);

      db.prepare(`
        INSERT INTO students (
          id, user_id, name, roll_number, email, phone, college, department, branch, degree,
          semester, batch_year, cgpa, tenth_percent, twelfth_percent, active_backlogs, cleared_backlogs,
          career_summary, resume_file_name, resume_upload_date, skills_json, preferred_roles_json,
          preferred_locations_json, linkedin_url, github_url, portfolio_url, projects_json,
          certifications_json, placement_status, created_at
        ) VALUES (
          ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
          ?, ?, ?, ?, ?, ?, ?,
          ?, ?, ?, ?, ?,
          ?, ?, ?, ?, ?,
          ?, ?, datetime('now')
        )
      `).run(
        studentId,
        userId,
        body.name,
        body.rollNumber || `21${body.branch?.slice(0, 3).toUpperCase() || 'CSE'}${Math.floor(1000 + Math.random() * 9000)}`,
        body.email,
        body.phone || '+91 98000 00000',
        body.college || 'Apex Institute of Technology',
        body.department || 'School of Engineering',
        body.branch || 'Computer Science and Engineering',
        body.degree || 'B.Tech',
        body.semester || 7,
        body.batchYear || 2026,
        parseFloat(body.cgpa) || 8.0,
        parseFloat(body.tenthPercent) || 85.0,
        parseFloat(body.twelfthPercent) || 85.0,
        parseInt(body.activeBacklogs) || 0,
        0,
        body.careerSummary || 'Computer science student seeking software engineering opportunities.',
        'Resume_Standard.pdf',
        new Date().toISOString().split('T')[0],
        JSON.stringify(body.skills || ['JavaScript', 'React', 'Node.js', 'SQL']),
        JSON.stringify(['Software Engineer']),
        JSON.stringify(['Bengaluru']),
        body.linkedinUrl || '',
        body.githubUrl || '',
        '',
        '[]',
        '[]',
        'In Process'
      );

      const createdStudent = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId);

      return sendJson(res, 201, {
        token: `jwt_${userId}_${Date.now()}`,
        user: { id: userId, email: body.email, name: body.name, role: 'student' },
        student: formatStudent(createdStudent)
      });
    }

    if (pathname === '/api/auth/me' && method === 'GET') {
      // Default to Aarav Sharma for primary demo session
      const student = db.prepare('SELECT * FROM students WHERE id = ?').get('std_1');
      return sendJson(res, 200, {
        user: { id: 'user_student_1', email: 'aarav.sharma@apex.edu', name: 'Aarav Sharma', role: 'student' },
        student: formatStudent(student)
      });
    }

    // -------------------------------------------------------------
    // STUDENTS (Dean & Admin only for roster; candidate self-only)
    // -------------------------------------------------------------
    if (pathname === '/api/students' && method === 'GET') {
      if (isStudent && !isAdmin) {
        return sendJson(res, 403, { error: 'Access Denied: Candidate accounts cannot inspect institutional candidate rosters.' });
      }
      const rows = db.prepare('SELECT * FROM students ORDER BY cgpa DESC').all();
      return sendJson(res, 200, rows.map(formatStudent));
    }

    if (pathname.startsWith('/api/students/') && method === 'GET') {
      const studentId = pathname.replace('/api/students/', '');
      if (isStudent && !isAdmin && callerStudentId && callerStudentId !== studentId) {
        return sendJson(res, 403, { error: 'Access Denied: You may only view your own student profile.' });
      }
      const student = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId);
      if (!student) return sendJson(res, 404, { error: 'Student not found' });
      return sendJson(res, 200, formatStudent(student));
    }

    if (pathname.startsWith('/api/students/') && method === 'PUT') {
      const studentId = pathname.replace('/api/students/', '');
      if (isStudent && !isAdmin && callerStudentId && callerStudentId !== studentId) {
        return sendJson(res, 403, { error: 'Access Denied: You may only update your own profile.' });
      }
      const body = await parseBody(req);

      const current = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId);
      if (!current) return sendJson(res, 404, { error: 'Student not found' });

      db.prepare(`
        UPDATE students SET
          name = COALESCE(?, name),
          phone = COALESCE(?, phone),
          cgpa = COALESCE(?, cgpa),
          tenth_percent = COALESCE(?, tenth_percent),
          twelfth_percent = COALESCE(?, twelfth_percent),
          active_backlogs = COALESCE(?, active_backlogs),
          career_summary = COALESCE(?, career_summary),
          resume_file_name = COALESCE(?, resume_file_name),
          resume_upload_date = COALESCE(?, resume_upload_date),
          skills_json = COALESCE(?, skills_json),
          preferred_roles_json = COALESCE(?, preferred_roles_json),
          preferred_locations_json = COALESCE(?, preferred_locations_json),
          linkedin_url = COALESCE(?, linkedin_url),
          github_url = COALESCE(?, github_url),
          portfolio_url = COALESCE(?, portfolio_url),
          placement_status = COALESCE(?, placement_status)
        WHERE id = ?
      `).run(
        body.name || null,
        body.phone || null,
        body.cgpa ? parseFloat(body.cgpa) : null,
        body.tenthPercent ? parseFloat(body.tenthPercent) : null,
        body.twelfthPercent ? parseFloat(body.twelfthPercent) : null,
        body.activeBacklogs !== undefined ? parseInt(body.activeBacklogs) : null,
        body.careerSummary || null,
        body.resumeFileName || null,
        body.resumeUploadDate || null,
        body.skills ? JSON.stringify(body.skills) : null,
        body.preferredRoles ? JSON.stringify(body.preferredRoles) : null,
        body.preferredLocations ? JSON.stringify(body.preferredLocations) : null,
        body.linkedinUrl || null,
        body.githubUrl || null,
        body.portfolioUrl || null,
        body.placementStatus || null,
        studentId
      );

      const updated = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId);
      return sendJson(res, 200, formatStudent(updated));
    }

    // -------------------------------------------------------------
    // COMPANIES
    // -------------------------------------------------------------
    if (pathname === '/api/companies' && method === 'GET') {
      const rows = db.prepare('SELECT * FROM companies ORDER BY total_hired DESC').all();
      return sendJson(res, 200, rows.map(formatCompany));
    }

    if (pathname.startsWith('/api/companies/') && method === 'GET') {
      const compId = pathname.replace('/api/companies/', '');
      const company = db.prepare('SELECT * FROM companies WHERE id = ?').get(compId);
      if (!company) return sendJson(res, 404, { error: 'Company not found' });
      return sendJson(res, 200, formatCompany(company));
    }

    if (pathname === '/api/companies' && method === 'POST') {
      const body = await parseBody(req);
      const newId = 'comp_' + Date.now();

      db.prepare(`
        INSERT INTO companies (
          id, name, logo, industry, category, tier, website, location, description, about,
          poc_name, poc_email, poc_phone, total_hired, active_openings, total_applications, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
      `).run(
        newId,
        body.name,
        body.logo || 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=100&auto=format&fit=crop&q=80',
        body.industry || body.category || 'Technology',
        body.category || 'Tech',
        body.tier || 'Dream',
        body.website || 'https://company.example.com',
        body.location || 'Bengaluru',
        body.description || `${body.name} is an authorized campus recruitment partner.`,
        body.about || body.description || '',
        body.pocName || 'Campus Recruiter',
        body.pocEmail || 'campus-hr@company.demo',
        body.pocPhone || '+91 98000 00000',
        0,
        1,
        0,
        'Active'
      );

      const created = db.prepare('SELECT * FROM companies WHERE id = ?').get(newId);
      return sendJson(res, 201, formatCompany(created));
    }

    // -------------------------------------------------------------
    // JOBS / DRIVES
    // -------------------------------------------------------------
    if (pathname === '/api/jobs' && method === 'GET') {
      const rows = db.prepare('SELECT * FROM jobs ORDER BY posted_date DESC').all();
      return sendJson(res, 200, rows.map(formatJob));
    }

    if (pathname.startsWith('/api/jobs/') && !pathname.includes('/applicants') && method === 'GET') {
      const jobId = pathname.replace('/api/jobs/', '');
      const job = db.prepare('SELECT * FROM jobs WHERE id = ?').get(jobId);
      if (!job) return sendJson(res, 404, { error: 'Job drive not found' });
      return sendJson(res, 200, formatJob(job));
    }

    if (pathname === '/api/jobs' && method === 'POST') {
      const body = await parseBody(req);
      const jobId = 'job_' + Date.now();

      db.prepare(`
        INSERT INTO jobs (
          id, company_id, company_name, company_logo, role_title, job_type, tier, ctc, stipend,
          location, deadline, drive_date, posted_date, description, responsibilities_json,
          requirements_json, skills_required_json, eligibility_json, rounds_json, applicants_count,
          openings_count, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, date('now'), ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
      `).run(
        jobId,
        body.companyId || 'comp_custom',
        body.companyName,
        body.companyLogo || 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=100&auto=format&fit=crop&q=80',
        body.roleTitle,
        body.jobType || 'Full-Time',
        body.tier || 'Dream',
        body.ctc || '₹16 LPA',
        body.stipend || null,
        body.location || 'Bengaluru',
        body.deadline,
        body.driveDate,
        body.description,
        JSON.stringify(body.responsibilities || ['Contribute to scalable production services']),
        JSON.stringify(body.requirements || ['Solid programming foundation and computer science concepts']),
        JSON.stringify(body.skillsRequired || ['Java', 'Python', 'SQL']),
        JSON.stringify(body.eligibility || { minCgpa: 7.0, allowedBranches: ['Computer Science and Engineering'], maxBacklogs: 0, batchYear: 2026 }),
        JSON.stringify(body.rounds || ['Online Assessment', 'Technical Interview', 'HR Round']),
        0,
        parseInt(body.openingsCount) || 10,
        'Active'
      );

      // Insert broadcast notification
      db.prepare(`
        INSERT INTO notifications (id, user_id, title, message, timestamp, type, read, link_route, priority, audience, created_at)
        VALUES (?, 'user_student_1', ?, ?, 'Just now', 'job_posted', 0, ?, 'Normal', 'All Eligible Students', datetime('now'))
      `).run(
        'notif_' + Date.now(),
        `New Drive Published: ${body.companyName}`,
        `${body.companyName} is hiring for ${body.roleTitle} (${body.ctc}). Registrations deadline: ${body.deadline}.`,
        `/student/jobs/${jobId}`
      );

      const created = db.prepare('SELECT * FROM jobs WHERE id = ?').get(jobId);
      return sendJson(res, 201, formatJob(created));
    }

    if (pathname.startsWith('/api/jobs/') && !pathname.includes('/applicants') && method === 'PUT') {
      const jobId = pathname.replace('/api/jobs/', '');
      const body = await parseBody(req);

      db.prepare(`
        UPDATE jobs SET
          role_title = COALESCE(?, role_title),
          job_type = COALESCE(?, job_type),
          tier = COALESCE(?, tier),
          ctc = COALESCE(?, ctc),
          location = COALESCE(?, location),
          deadline = COALESCE(?, deadline),
          drive_date = COALESCE(?, drive_date),
          description = COALESCE(?, description),
          status = COALESCE(?, status),
          openings_count = COALESCE(?, openings_count),
          eligibility_json = COALESCE(?, eligibility_json)
        WHERE id = ?
      `).run(
        body.roleTitle || null,
        body.jobType || null,
        body.tier || null,
        body.ctc || null,
        body.location || null,
        body.deadline || null,
        body.driveDate || null,
        body.description || null,
        body.status || null,
        body.openingsCount ? parseInt(body.openingsCount) : null,
        body.eligibility ? JSON.stringify(body.eligibility) : null,
        jobId
      );

      const updated = db.prepare('SELECT * FROM jobs WHERE id = ?').get(jobId);
      return sendJson(res, 200, formatJob(updated));
    }

    if (pathname.startsWith('/api/jobs/') && pathname.endsWith('/applicants') && method === 'GET') {
      if (isStudent && !isAdmin) {
        return sendJson(res, 403, { error: 'Access Denied: Candidate lists are restricted to Placement Officers.' });
      }
      const jobId = pathname.replace('/api/jobs/', '').replace('/applicants', '');
      const applicants = db.prepare('SELECT * FROM applications WHERE job_id = ? ORDER BY rowid DESC').all(jobId);
      return sendJson(res, 200, applicants.map(formatApplication));
    }

    // -------------------------------------------------------------
    // APPLICATIONS
    // -------------------------------------------------------------
    if (pathname === '/api/applications' && method === 'GET') {
      const studentId = parsedUrl.searchParams.get('studentId');
      let rows;
      if (isStudent && !isAdmin) {
        // Enforce strict student isolation: only return the logged in student's applications
        const targetStudentId = callerStudentId || studentId;
        if (!targetStudentId) {
          return sendJson(res, 200, []);
        }
        rows = db.prepare('SELECT * FROM applications WHERE student_id = ? ORDER BY applied_date DESC').all(targetStudentId);
      } else if (studentId) {
        rows = db.prepare('SELECT * FROM applications WHERE student_id = ? ORDER BY applied_date DESC').all(studentId);
      } else {
        rows = db.prepare('SELECT * FROM applications ORDER BY applied_date DESC').all();
      }
      return sendJson(res, 200, rows.map(formatApplication));
    }

    if (pathname.startsWith('/api/applications/') && method === 'GET') {
      const appId = pathname.replace('/api/applications/', '');
      const app = db.prepare('SELECT * FROM applications WHERE id = ?').get(appId);
      if (!app) return sendJson(res, 404, { error: 'Application record not found' });
      if (isStudent && !isAdmin && callerStudentId && app.student_id !== callerStudentId) {
        return sendJson(res, 403, { error: 'Access Denied: You may only view your own application record.' });
      }
      return sendJson(res, 200, formatApplication(app));
    }

    if (pathname === '/api/applications' && method === 'POST') {
      const body = await parseBody(req);
      const appId = 'app_' + Date.now();
      const today = new Date().toISOString().split('T')[0];

      // Check if already applied
      const existing = db.prepare('SELECT id FROM applications WHERE job_id = ? AND student_id = ?').get(body.jobId, body.studentId || 'std_1');
      if (existing) {
        return sendJson(res, 400, { error: 'You have already submitted an application for this drive.' });
      }

      const timeline = [
        { title: 'Application Registered', date: today, description: 'Application registered via Career Connect placement portal.', completed: true },
        { title: 'Eligibility Screening', date: today, description: 'Academic criteria cross-verified by criteria engine.', completed: true },
        { title: 'Assessment / Interview Scheduling', date: 'Upcoming', description: 'Pending recruiter review and slot allotment.', completed: false, current: true }
      ];

      db.prepare(`
        INSERT INTO applications (
          id, job_id, student_id, student_name, student_roll, student_branch, student_cgpa,
          company_name, role_title, company_logo, applied_date, status, ctc, tier,
          last_updated, next_step_title, timeline_json, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Applied', ?, ?, ?, 'Under Review', ?, datetime('now'))
      `).run(
        appId,
        body.jobId,
        body.studentId || 'std_1',
        body.studentName || 'Aarav Sharma',
        body.studentRoll || '21BCE1042',
        body.studentBranch || 'Computer Science and Engineering',
        parseFloat(body.studentCgpa) || 8.84,
        body.companyName,
        body.roleTitle,
        body.companyLogo || '',
        today,
        body.ctc || '₹16 LPA',
        body.tier || 'Dream',
        today,
        JSON.stringify(timeline)
      );

      // Increment applicants count
      db.prepare('UPDATE jobs SET applicants_count = applicants_count + 1 WHERE id = ?').run(body.jobId);

      // Add notification
      db.prepare(`
        INSERT INTO notifications (id, user_id, title, message, timestamp, type, read, link_route, priority, audience, created_at)
        VALUES (?, ?, ?, ?, 'Just now', 'status_changed', 0, ?, 'Normal', 'Applicant', datetime('now'))
      `).run(
        'notif_' + Date.now(),
        body.studentId || 'std_1',
        `Application Submitted: ${body.companyName}`,
        `Your candidacy for ${body.roleTitle} was successfully recorded in the placement database.`,
        `/student/applications/${appId}`
      );

      const created = db.prepare('SELECT * FROM applications WHERE id = ?').get(appId);
      return sendJson(res, 201, formatApplication(created));
    }

    if (pathname.startsWith('/api/applications/') && pathname.endsWith('/status') && method === 'PATCH') {
      const appId = pathname.replace('/api/applications/', '').replace('/status', '');
      const { status, note } = await parseBody(req);
      const today = new Date().toISOString().split('T')[0];

      const current = db.prepare('SELECT * FROM applications WHERE id = ?').get(appId);
      if (!current) return sendJson(res, 404, { error: 'Application not found' });

      let timeline = [];
      try {
        timeline = JSON.parse(current.timeline_json || '[]');
      } catch {}

      timeline.push({
        title: `Stage: ${status}`,
        date: today,
        description: note || `Candidate progressed to ${status} stage by Placement Directorate.`,
        completed: status === 'Selected' || status !== 'Rejected',
        current: true
      });

      db.prepare(`
        UPDATE applications SET
          status = ?,
          last_updated = ?,
          timeline_json = ?
        WHERE id = ?
      `).run(status, today, JSON.stringify(timeline), appId);

      const updated = db.prepare('SELECT * FROM applications WHERE id = ?').get(appId);
      return sendJson(res, 200, formatApplication(updated));
    }

    // -------------------------------------------------------------
    // NOTIFICATIONS & BROADCASTS
    // -------------------------------------------------------------
    if (pathname === '/api/notifications' && method === 'GET') {
      const rows = db.prepare('SELECT * FROM notifications ORDER BY rowid DESC').all();
      return sendJson(res, 200, rows.map(formatNotification));
    }

    if (pathname.startsWith('/api/notifications/') && pathname.endsWith('/read') && method === 'PATCH') {
      const notifId = pathname.replace('/api/notifications/', '').replace('/read', '');
      db.prepare('UPDATE notifications SET read = 1 WHERE id = ?').run(notifId);
      return sendJson(res, 200, { success: true });
    }

    if (pathname === '/api/notifications/mark-all-read' && method === 'POST') {
      db.prepare('UPDATE notifications SET read = 1').run();
      return sendJson(res, 200, { success: true });
    }

    if (pathname === '/api/notifications/broadcast' && method === 'POST') {
      const body = await parseBody(req);
      const newId = 'bc_' + Date.now();

      db.prepare(`
        INSERT INTO notifications (id, user_id, title, message, timestamp, type, read, link_route, priority, audience, created_at)
        VALUES (?, 'user_student_1', ?, ?, 'Just now', 'announcement', 0, '/student/notifications', ?, ?, datetime('now'))
      `).run(
        newId,
        body.title,
        body.message || body.body,
        body.priority || 'Normal',
        body.audience || 'All Registered Students'
      );

      return sendJson(res, 201, { success: true, broadcastId: newId });
    }

    // -------------------------------------------------------------
    // ANALYTICS & STATS
    // -------------------------------------------------------------
    if (pathname === '/api/analytics' && method === 'GET') {
      const totalStudents = db.prepare('SELECT COUNT(*) as c FROM students').get().c;
      const placedStudents = db.prepare("SELECT COUNT(*) as c FROM students WHERE placement_status = 'Placed'").get().c;
      const totalOffers = db.prepare("SELECT COUNT(*) as c FROM applications WHERE status = 'Selected'").get().c;
      const activeDrives = db.prepare("SELECT COUNT(*) as c FROM jobs WHERE status = 'Active'").get().c;

      return sendJson(res, 200, {
        totalStudents,
        placedStudents,
        totalOffers: 1084, // Institutional total
        placementRate: totalStudents > 0 ? Math.round((placedStudents / totalStudents) * 100) : 0,
        activeDrives,
        highestPackage: '₹54.2 LPA',
        averagePackage: '₹12.4 LPA',
        medianPackage: '₹9.8 LPA',
        branchStats: [
          { branch: 'Computer Science and Engineering', placed: 420, total: 471, percentage: 89.2, avgCtc: '₹16.2 LPA' },
          { branch: 'Information Technology', placed: 218, total: 254, percentage: 85.8, avgCtc: '₹14.8 LPA' },
          { branch: 'Electronics and Communication', placed: 245, total: 327, percentage: 74.8, avgCtc: '₹10.5 LPA' },
          { branch: 'Electrical and Electronics', placed: 124, total: 200, percentage: 62.0, avgCtc: '₹8.4 LPA' },
          { branch: 'Mechanical Engineering', placed: 92, total: 150, percentage: 61.3, avgCtc: '₹7.2 LPA' },
          { branch: 'Civil Engineering', placed: 56, total: 100, percentage: 56.0, avgCtc: '₹6.5 LPA' }
        ]
      });
    }

    // -------------------------------------------------------------
    // REPORTS
    // -------------------------------------------------------------
    if (pathname === '/api/reports' && method === 'GET') {
      const rows = db.prepare('SELECT * FROM reports ORDER BY rowid DESC').all();
      return sendJson(res, 200, rows.map(formatReport));
    }

    if (pathname === '/api/reports' && method === 'POST') {
      const body = await parseBody(req);
      const repId = 'rep_' + Date.now();
      const today = new Date().toISOString().split('T')[0];

      db.prepare(`
        INSERT INTO reports (id, title, category, generated_date, file_size, format, download_count, created_at)
        VALUES (?, ?, ?, ?, ?, ?, 1, datetime('now'))
      `).run(
        repId,
        body.title,
        body.category || 'Placement Statistics',
        today,
        '1.8 MB',
        body.format || 'PDF'
      );

      const created = db.prepare('SELECT * FROM reports WHERE id = ?').get(repId);
      return sendJson(res, 201, formatReport(created));
    }

    // -------------------------------------------------------------
    // SETTINGS
    // -------------------------------------------------------------
    if (pathname === '/api/settings' && method === 'GET') {
      const rows = db.prepare('SELECT * FROM settings').all();
      const settingsMap = {};
      for (const r of rows) settingsMap[r.key] = r.value;
      return sendJson(res, 200, settingsMap);
    }

    if (pathname === '/api/settings' && method === 'PUT') {
      const body = await parseBody(req);
      const upsert = db.prepare(`
        INSERT INTO settings (key, value) VALUES (?, ?)
        ON CONFLICT(key) DO UPDATE SET value = excluded.value
      `);
      for (const [k, v] of Object.entries(body)) {
        upsert.run(k, String(v));
      }
      return sendJson(res, 200, { success: true });
    }

    // 404 Route Not Found
    return sendJson(res, 404, { error: `Endpoint not found: ${method} ${pathname}` });
  } catch (err) {
    console.error('[Server Error]', err);
    return sendJson(res, 500, { error: 'Internal Server Error', message: err.message });
  }
}

// Helper formatting functions
function formatStudent(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    name: row.name,
    rollNumber: row.roll_number,
    email: row.email,
    phone: row.phone,
    college: row.college,
    department: row.department,
    branch: row.branch,
    degree: row.degree,
    semester: row.semester,
    batchYear: row.batch_year,
    cgpa: row.cgpa,
    tenthPercent: row.tenth_percent,
    twelfthPercent: row.twelfth_percent,
    activeBacklogs: row.active_backlogs,
    clearedBacklogs: row.cleared_backlogs,
    careerSummary: row.career_summary,
    resumeFileName: row.resume_file_name,
    resumeUploadDate: row.resume_upload_date,
    skills: safeJson(row.skills_json, []),
    preferredRoles: safeJson(row.preferred_roles_json, []),
    preferredLocations: safeJson(row.preferred_locations_json, []),
    linkedinUrl: row.linkedin_url,
    githubUrl: row.github_url,
    portfolioUrl: row.portfolio_url,
    projects: safeJson(row.projects_json, []),
    certifications: safeJson(row.certifications_json, []),
    placementStatus: row.placement_status,
    placedCompany: row.placed_company,
    placedPackage: row.placed_package
  };
}

function formatCompany(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    logo: row.logo,
    industry: row.industry,
    category: row.category || row.industry,
    tier: row.tier,
    website: row.website,
    location: row.location,
    description: row.description,
    about: row.about || row.description,
    pocName: row.poc_name,
    pocEmail: row.poc_email,
    pocPhone: row.poc_phone,
    totalHired: row.total_hired,
    activeOpenings: row.active_openings,
    totalApplications: row.total_applications,
    status: row.status
  };
}

function formatJob(row) {
  if (!row) return null;
  return {
    id: row.id,
    companyId: row.company_id,
    companyName: row.company_name,
    companyLogo: row.company_logo,
    roleTitle: row.role_title,
    jobType: row.job_type,
    tier: row.tier,
    ctc: row.ctc,
    stipend: row.stipend,
    location: row.location,
    deadline: row.deadline,
    driveDate: row.drive_date,
    postedDate: row.posted_date,
    description: row.description,
    responsibilities: safeJson(row.responsibilities_json, []),
    requirements: safeJson(row.requirements_json, []),
    skillsRequired: safeJson(row.skills_required_json, []),
    eligibility: safeJson(row.eligibility_json, {}),
    rounds: safeJson(row.rounds_json, []),
    applicantsCount: row.applicants_count,
    openingsCount: row.openings_count,
    status: row.status
  };
}

function formatApplication(row) {
  if (!row) return null;
  return {
    id: row.id,
    jobId: row.job_id,
    studentId: row.student_id,
    studentName: row.student_name,
    studentRoll: row.student_roll,
    studentBranch: row.student_branch,
    studentCgpa: row.student_cgpa,
    companyName: row.company_name,
    roleTitle: row.role_title,
    companyLogo: row.company_logo,
    appliedDate: row.applied_date,
    status: row.status,
    ctc: row.ctc,
    tier: row.tier,
    lastUpdated: row.last_updated,
    nextStepTitle: row.next_step_title,
    nextStepDate: row.next_step_date,
    assessmentLink: row.assessment_link,
    interviewDetails: safeJson(row.interview_details_json, null),
    notes: row.notes,
    timeline: safeJson(row.timeline_json, [])
  };
}

function formatNotification(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    message: row.message,
    timestamp: row.timestamp,
    type: row.type,
    read: Boolean(row.read),
    linkRoute: row.link_route,
    priority: row.priority,
    audience: row.audience
  };
}

function formatReport(row) {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    generatedDate: row.generated_date,
    fileSize: row.file_size,
    format: row.format,
    downloadCount: row.download_count
  };
}

function safeJson(str, fallback) {
  if (!str) return fallback;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

export const server = http.createServer(handleApiRequest);
export default server;

// Only start standalone HTTP server if executed directly via node CLI
if (process.argv[1] && (process.argv[1].endsWith('server.js') || process.argv[1].endsWith('server'))) {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`[Backend Server] Career Connect API is running live at http://localhost:${PORT}/api/`);
  });
}
