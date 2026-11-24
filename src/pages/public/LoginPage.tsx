import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Lock,
  Mail,
  Eye,
  EyeOff,
  CheckCircle2,
  Building2,
  AlertCircle,
  Phone,
  FileText,
  KeyRound,
  Shield,
  UserCheck
} from 'lucide-react';
import { ThemeToggle } from '../../components/common/ThemeToggle';

export const LoginPage: React.FC = () => {
  const { setRole, navigateTo, addToast, student, loginUser, currentRole } = useApp();

  // Active view: 'student' | 'dean' (Strictly 2 roles - no public student rosters)
  const [activePortalTab, setActivePortalTab] = useState<'student' | 'dean'>('student');

  // Form states for Student Login
  const [studentEmail, setStudentEmail] = useState('21BCE1042');
  const [studentPassword, setStudentPassword] = useState('password123');
  const [showStudentPassword, setShowStudentPassword] = useState(false);
  const [studentLoading, setStudentLoading] = useState(false);
  const [studentError, setStudentError] = useState('');

  // Form states for Dean Login
  const [deanEmail, setDeanEmail] = useState('priya.sharma@campus.edu');
  const [deanPassword, setDeanPassword] = useState('admin123');
  const [showDeanPassword, setShowDeanPassword] = useState(false);
  const [deanLoading, setDeanLoading] = useState(false);
  const [deanError, setDeanError] = useState('');

  // Placement Dean Account Details
  const deanAccount = {
    id: 'admin_dean',
    name: 'Dr. Priya Sharma',
    email: 'priya.sharma@campus.edu',
    designation: 'Director of Placements & Dean Corporate Relations',
    department: 'University Placement Directorate',
    badge: 'Directorate Head',
    cabin: 'Room 102, Ramanujan Academic Block',
    phone: '+91 11 2659 1234'
  };

  const handleStudentFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStudentLoading(true);
    setStudentError('');

    try {
      const success = await loginUser(studentEmail, studentPassword, 'student');
      if (!success) {
        setStudentError('Authentication failed. Please verify your roll number and password.');
      }
    } catch (err: any) {
      setStudentError(err.message || 'Unable to connect to placement authentication server.');
    } finally {
      setStudentLoading(false);
    }
  };

  const handleDeanFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDeanLoading(true);
    setDeanError('');

    try {
      const success = await loginUser(deanEmail, deanPassword, 'admin');
      if (!success) {
        setDeanError('Dean authentication failed. Please verify administrative email and master key.');
      }
    } catch (err: any) {
      setDeanError(err.message || 'Placement Directorate authentication error.');
    } finally {
      setDeanLoading(false);
    }
  };

  const handleAutofillStudent = () => {
    setStudentEmail('21BCE1042');
    setStudentPassword('password123');
    addToast('Credentials Filled', 'Sample student credentials loaded into login input.', 'info');
  };

  const handleAutofillDean = () => {
    setDeanEmail('priya.sharma@campus.edu');
    setDeanPassword('admin123');
    addToast('Directorate Credentials Filled', 'Placement Dean credentials loaded.', 'info');
  };

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col transition-colors duration-200">
      {/* 1. TOP INSTITUTIONAL ACCREDITATION MASTHEAD */}
      <div className="bg-surface border-b border-border text-[11px] py-1.5 px-4 text-text-muted">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="font-bold text-text">Apex Institute of Technology &amp; Management</span>
            <span className="text-border">|</span>
            <span className="text-primary font-semibold">NAAC 'A++' Accredited Institution</span>
            <span className="text-border hidden md:inline">|</span>
            <span className="hidden md:inline">NIRF Top-25 Engineering University</span>
          </div>
          <div className="flex items-center gap-4 text-text-muted">
            <span>Placement Session 2024–2025</span>
            <span>TPO Helpdesk: +91 11 2659 1234</span>
            <ThemeToggle className="py-0.5 px-1.5" />
          </div>
        </div>
      </div>

      {/* 2. OFFICIAL UNIVERSITY PORTAL HEADER */}
      <header className="bg-surface border-b border-border shadow-xs sticky top-0 z-30 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo & University Placement Branding */}
          <div
            onClick={() => navigateTo('/')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-surface-alt border border-border flex items-center justify-center text-primary shadow-xs group-hover:border-primary transition-all">
              <Compass className="w-7 h-7 text-primary" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl text-text tracking-tight">Career Connect</span>
                <span className="bg-primary/10 text-primary text-[10px] font-black px-2 py-0.5 rounded-full border border-primary/20 uppercase tracking-wider">
                  Campus TPO Portal
                </span>
              </div>
              <p className="text-xs text-text-muted font-semibold tracking-wide">
                Directorate of Training &amp; Placement Services
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateTo('/')}
              className="btn-secondary text-xs py-2 px-3.5 hidden sm:inline-flex"
            >
              Public Home
            </button>
            <button
              onClick={() => navigateTo('/register')}
              className="btn-primary text-xs py-2 px-4 shadow-xs"
            >
              <span>Student Registration</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* 3. LOGGED-IN NOTICE (If user already has an active session) */}
      {currentRole !== 'guest' && (
        <div className="bg-primary/10 border-b border-primary/20 px-4 py-2.5 text-xs text-text">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2 font-medium">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>
                Active session detected as <strong className="font-bold text-text">{currentRole === 'student' ? student.name : 'Dr. Priya Sharma'}</strong> ({currentRole}).
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigateTo(currentRole === 'student' ? '/student/dashboard' : '/admin/dashboard')}
                className="btn-primary text-xs py-1 px-3"
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => setRole('guest')}
                className="btn-secondary text-xs py-1 px-3"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. PLACEMENT SESSION LIVE METRICS RIBBON */}
      <div className="bg-surface-alt text-text py-3.5 px-4 sm:px-6 border-b border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="border-r border-border last:border-0 pr-2">
            <div className="text-xl sm:text-2xl font-black text-primary tracking-tight">94.2%</div>
            <div className="text-[11px] text-text-muted font-medium uppercase tracking-wider">Placement Rate (2024–25)</div>
          </div>
          <div className="border-r border-border last:border-0 pr-2">
            <div className="text-xl sm:text-2xl font-black text-text tracking-tight">₹48.0 LPA</div>
            <div className="text-[11px] text-text-muted font-medium uppercase tracking-wider">Highest Package (Google)</div>
          </div>
          <div className="border-r border-border last:border-0 pr-2">
            <div className="text-xl sm:text-2xl font-black text-text tracking-tight">₹18.4 LPA</div>
            <div className="text-[11px] text-text-muted font-medium uppercase tracking-wider">Avg Dream CTC</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black text-primary tracking-tight">180+</div>
            <div className="text-[11px] text-text-muted font-medium uppercase tracking-wider">Corporate Partners</div>
          </div>
        </div>
      </div>

      {/* 5. MAIN PORTAL BODY & ROLE LOGIN GATEWAY */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full space-y-8">
        {/* Title and Gateway Selector */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black tracking-wide uppercase border border-primary/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Secure Campus Single Sign-On</span>
          </div>
          <h1 className="text-3xl font-black text-text tracking-tight">
            Sign In to Career Connect
          </h1>
          <p className="text-xs sm:text-sm text-text-muted">
            Access is role-based and secured. Students may only access their personal academic dossiers, eligibility checks, and applied drives.
          </p>
        </div>

        {/* 2-Tab Segmented Selector (Student vs Dean ONLY) */}
        <div className="flex justify-center">
          <div className="inline-flex p-1.5 rounded-2xl card-themed">
            <button
              onClick={() => setActivePortalTab('student')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 ${
                activePortalTab === 'student'
                  ? 'bg-primary text-white shadow-xs'
                  : 'text-text-muted hover:text-text hover:bg-surface-alt'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Student Candidate Login</span>
            </button>

            <button
              onClick={() => setActivePortalTab('dean')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 ${
                activePortalTab === 'dean'
                  ? 'bg-primary text-white shadow-xs'
                  : 'text-text-muted hover:text-text hover:bg-surface-alt'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Dean &amp; Directorate Login</span>
            </button>
          </div>
        </div>

        {/* =================================================================== */}
        {/* TAB 1: SECURE STUDENT CANDIDATE SIGN IN                             */}
        {/* =================================================================== */}
        {activePortalTab === 'student' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left 6 Columns: Privacy Statement & Enrollment Action */}
            <div className="md:col-span-6 card-themed p-6 sm:p-8 space-y-6">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold border border-primary/20">
                  <Shield className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-text">Student Data Privacy Protected</h3>
                <p className="text-xs text-text-muted leading-relaxed">
                  In accordance with university placement cell policy, <strong className="text-text font-semibold">each student can only view their own credentials, academic scores, and applied drives</strong>. Credentials and applications of other students remain strictly confidential.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-surface-alt border border-border space-y-2 text-xs">
                <div className="font-bold text-text flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Authorized Candidate Capabilities:</span>
                </div>
                <ul className="space-y-1.5 text-text-muted pl-5 list-disc">
                  <li>Check personal eligibility against active drives</li>
                  <li>Track personal interview rounds and OA links</li>
                  <li>Manage personal resume and technical skills</li>
                  <li>Accept verified campus placement offers</li>
                </ul>
              </div>

              <div className="pt-2 border-t border-border space-y-3">
                <div className="text-xs font-bold text-text">Not registered with the placement cell yet?</div>
                <button
                  type="button"
                  onClick={() => navigateTo('/register')}
                  className="btn-primary w-full text-xs py-3"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Enroll as New Candidate (Register Here)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right 6 Columns: Secure Student Authentication Form */}
            <div className="md:col-span-6 card-themed p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-black text-primary uppercase tracking-wider">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Candidate Authentication</span>
                </div>
                <h3 className="text-lg font-black text-text">Sign In with Student Credentials</h3>
                <p className="text-xs text-text-muted">
                  Enter your assigned university roll number or institutional webmail.
                </p>
              </div>

              {studentError && (
                <div className="p-3 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{studentError}</span>
                </div>
              )}

              <form onSubmit={handleStudentFormSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-text">
                    University Roll Number or Campus Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      placeholder="e.g. 21BCE1042 or student@campus.edu"
                      required
                      className="input-themed w-full pl-10 pr-3.5 py-2.5 text-xs text-text"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-text">
                      Password *
                    </label>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showStudentPassword ? 'text' : 'password'}
                      value={studentPassword}
                      onChange={(e) => setStudentPassword(e.target.value)}
                      placeholder="Enter candidate password"
                      required
                      className="input-themed w-full pl-10 pr-10 py-2.5 text-xs text-text"
                    />
                    <button
                      type="button"
                      onClick={() => setShowStudentPassword(!showStudentPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text"
                      aria-label={showStudentPassword ? "Hide password" : "Show password"}
                    >
                      {showStudentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={studentLoading}
                    className="btn-primary w-full text-xs py-3"
                  >
                    {studentLoading ? (
                      <span>Verifying Credentials...</span>
                    ) : (
                      <>
                        <span>Authenticate &amp; Enter Student Dashboard</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Private Demo Test Helper (Fills only the input box, does not expose other students) */}
              <div className="pt-3 border-t border-border text-center">
                <button
                  type="button"
                  onClick={handleAutofillStudent}
                  className="text-[11px] font-bold text-primary hover:underline inline-flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3 text-warning" />
                  <span>Fill Sample Candidate Credentials (Roll 21BCE1042)</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* TAB 2: DEAN & PLACEMENT DIRECTORATE (OFFICIAL ADMINISTRATIVE ACCESS)*/}
        {/* =================================================================== */}
        {activePortalTab === 'dean' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left 6 Columns: Dean Executive Persona Card */}
            <div className="md:col-span-6 card-themed p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-4 pb-6 border-b border-border">
                <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center font-black text-xl border-2 border-primary/30">
                  PS
                </div>
                <div>
                  <h2 className="text-xl font-black text-text">{deanAccount.name}</h2>
                  <p className="text-xs text-text-muted mt-0.5">
                    {deanAccount.designation}
                  </p>
                  <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded bg-warning/10 text-warning border border-warning/20">
                    {deanAccount.badge}
                  </span>
                </div>
              </div>

              <div className="text-xs text-text-muted space-y-2 leading-relaxed">
                <p>
                  Executive oversight over campus recruitment drives, company empanelment, algorithmic CGPA cutoffs, and verified placement statistics.
                </p>
                <p className="text-[11px]">
                  Location: {deanAccount.cabin} • Direct: {deanAccount.phone}
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setRole('admin');
                    navigateTo('/admin/dashboard');
                  }}
                  className="btn-primary w-full text-xs py-3"
                >
                  <span>1-Click Dean Access (Dr. Priya Sharma)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right 6 Columns: Dean Directorate Credentials Form */}
            <div className="md:col-span-6 card-themed p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-black text-primary uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Directorate Authorization</span>
                </div>
                <h3 className="text-lg font-black text-text">Placement Dean Staff Login</h3>
                <p className="text-xs text-text-muted">
                  Official faculty &amp; placement administration access. All actions are audited.
                </p>
              </div>

              {deanError && (
                <div className="p-3 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{deanError}</span>
                </div>
              )}

              <form onSubmit={handleDeanFormSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-text">
                    Dean / Placement Officer Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={deanEmail}
                      onChange={(e) => setDeanEmail(e.target.value)}
                      placeholder="priya.sharma@campus.edu"
                      required
                      className="input-themed w-full pl-10 pr-3.5 py-2.5 text-xs text-text"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-text">
                      Directorate Master Key *
                    </label>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showDeanPassword ? 'text' : 'password'}
                      value={deanPassword}
                      onChange={(e) => setDeanPassword(e.target.value)}
                      placeholder="Enter authorization key"
                      required
                      className="input-themed w-full pl-10 pr-10 py-2.5 text-xs text-text"
                    />
                    <button
                      type="button"
                      onClick={() => setShowDeanPassword(!showDeanPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text"
                      aria-label={showDeanPassword ? "Hide password" : "Show password"}
                    >
                      {showDeanPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={deanLoading}
                    className="btn-primary w-full text-xs py-3"
                  >
                    {deanLoading ? (
                      <span>Authorizing Access...</span>
                    ) : (
                      <>
                        <span>Authorize &amp; Enter Dean Portal</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div className="pt-3 border-t border-border text-center">
                <button
                  type="button"
                  onClick={handleAutofillDean}
                  className="text-[11px] font-bold text-primary hover:underline inline-flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3 text-warning" />
                  <span>Fill Dean Credentials (`priya.sharma@campus.edu`)</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 6. INSTITUTIONAL PLACEMENT BULLETINS & NOTICE BOARD */}
        <div className="card-themed p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <AlertCircle className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-black text-text">
                Official Placement Directorate Circulars
              </h3>
            </div>
            <span className="text-[11px] font-bold text-text-muted bg-surface-alt px-2.5 py-1 rounded-lg border border-border">
              Session 2024–2025 Active
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-surface-alt border border-border space-y-1">
              <div className="font-bold text-text flex items-center gap-1.5">
                <span className="px-1.5 py-0.5 rounded bg-danger/10 text-danger text-[10px] font-bold border border-danger/20">URGENT</span>
                <span>Day-1 Super Dream Slotting Finalized</span>
              </div>
              <p className="text-text-muted">
                Assessments for Google, Microsoft, and Goldman Sachs scheduled for Saturday at 10:00 AM IST.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-alt border border-border space-y-1">
              <div className="font-bold text-text flex items-center gap-1.5">
                <span className="px-1.5 py-0.5 rounded bg-info/10 text-info text-[10px] font-bold border border-info/20">POLICY</span>
                <span>Single Offer Rule Enforcement</span>
              </div>
              <p className="text-text-muted">
                Acceptance of any Super Dream package concludes ongoing participation in other recruitment drives.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* 7. INSTITUTIONAL ACCREDITED FOOTER */}
      <footer className="bg-surface-alt text-text-muted border-t border-border py-6 px-4 sm:px-6 lg:px-8 mt-12 transition-colors duration-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            © 2024–2026 Apex Institute of Technology &amp; Management • Directorate of Training &amp; Placement.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Student Privacy Policy</span>
            <span>•</span>
            <span>Placement Code of Conduct</span>
            <span>•</span>
            <span>Helpdesk: tpo@apex.edu</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LoginPage;
