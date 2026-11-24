import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  GraduationCap,
  ArrowRight,
  Sparkles,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Building2,
  Phone,
  Award,
  BookOpen,
  FileText,
  Briefcase,
  MapPin,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const { registerStudent, navigateTo, addToast } = useApp();

  // Form states - Section 1: Basic & Auth
  const [fullName, setFullName] = useState('Devansh Saxena');
  const [email, setEmail] = useState('devansh.s@campus.edu');
  const [password, setPassword] = useState('student@2026');
  const [confirmPassword, setConfirmPassword] = useState('student@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState('+91 98123 45678');

  // Section 2: Academic Profile
  const [rollNumber, setRollNumber] = useState('21BCE1098');
  const [branch, setBranch] = useState('Computer Science and Engineering');
  const [department, setDepartment] = useState('School of Computer Science & Engineering');
  const [degree, setDegree] = useState('B.Tech');
  const [semester, setSemester] = useState<number>(7);
  const [batchYear, setBatchYear] = useState<number>(2026);
  const [cgpa, setCgpa] = useState<number>(8.52);
  const [tenthPercent, setTenthPercent] = useState<number>(92.4);
  const [twelfthPercent, setTwelfthPercent] = useState<number>(89.8);
  const [activeBacklogs, setActiveBacklogs] = useState<number>(0);
  const [clearedBacklogs, setClearedBacklogs] = useState<number>(0);

  // Section 3: Professional & Career
  const [careerSummary, setCareerSummary] = useState(
    'Aspiring software engineer specialized in full-stack web applications, REST APIs, and database engineering. Seeking placement opportunities in product engineering teams.'
  );
  const [skillsString, setSkillsString] = useState('React, TypeScript, Node.js, Python, PostgreSQL, Docker, Git');
  const [preferredRolesString, setPreferredRolesString] = useState('Software Engineer, Full-Stack Developer, Backend Engineer');
  const [preferredLocationsString, setPreferredLocationsString] = useState('Bengaluru, Hyderabad, Pune');
  const [resumeFileName, setResumeFileName] = useState('Devansh_Saxena_Resume_2026.pdf');

  // Terms & UI states
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Autofill helper
  const handleAutofillDemo = () => {
    const randomId = Math.floor(1000 + Math.random() * 9000);
    setFullName('Karan Malhotra');
    setEmail(`karan.m${randomId}@campus.edu`);
    setRollNumber(`21BIT${randomId}`);
    setBranch('Information Technology');
    setDepartment('School of Information Technology');
    setCgpa(8.75);
    setTenthPercent(94.0);
    setTwelfthPercent(91.5);
    setActiveBacklogs(0);
    setSkillsString('Java, Spring Boot, React, SQL, AWS, Kubernetes');
    setPreferredRolesString('Software Engineer, Cloud Developer');
    setCareerSummary('IT undergraduate with hands-on experience building enterprise Spring Boot microservices and modern frontend applications.');
    setResumeFileName('Karan_Malhotra_Resume.pdf');
    setPassword('student@2026');
    setConfirmPassword('student@2026');
    addToast('Autofilled Candidate Form', 'Loaded demo candidate data for registration.', 'info');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please verify both password entries.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    if (!agreeTerms) {
      setErrorMessage('You must review and agree to the Institutional Placement Advisory Guidelines.');
      return;
    }

    if (cgpa < 0 || cgpa > 10) {
      setErrorMessage('Please provide a valid CGPA between 0.00 and 10.00.');
      return;
    }

    setIsLoading(true);

    const skills = skillsString.split(',').map((s) => s.trim()).filter(Boolean);
    const preferredRoles = preferredRolesString.split(',').map((r) => r.trim()).filter(Boolean);
    const preferredLocations = preferredLocationsString.split(',').map((l) => l.trim()).filter(Boolean);

    try {
      const success = await registerStudent({
        name: fullName,
        email,
        password,
        phone,
        rollNumber,
        branch,
        department,
        degree,
        semester,
        batchYear,
        cgpa,
        tenthPercent,
        twelfthPercent,
        activeBacklogs,
        clearedBacklogs,
        careerSummary,
        resumeFileName,
        skills,
        preferredRoles,
        preferredLocations,
        placementStatus: 'In Process',
        projects: [
          {
            title: 'Campus Placement & Recruitment Portal',
            description: 'Full-stack application with real-time eligibility evaluation and application tracking.',
            technologies: ['React', 'TypeScript', 'Node.js', 'SQLite']
          }
        ],
        certifications: [
          { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2025' }
        ]
      });

      setIsLoading(false);
      if (!success) {
        setErrorMessage('Registration could not be completed. The roll number or email might already be registered.');
      }
    } catch (err: any) {
      setIsLoading(false);
      setErrorMessage(err.message || 'Registration failed. Please verify database connection.');
    }
  };

  return (
    <div className="min-h-screen bg-brand-ivory text-brand-text flex flex-col justify-between py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto w-full space-y-8">
        {/* Top Institutional Header */}
        <div className="text-center space-y-2">
          <div
            onClick={() => navigateTo('/')}
            className="inline-flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-dark text-brand-gold flex items-center justify-center font-black shadow-md border border-brand-midnight">
              <Compass className="w-6 h-6 text-brand-gold group-hover:rotate-45 transition-transform duration-300" />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-2xl text-brand-dark tracking-tight">Career Connect</span>
                <span className="bg-brand-mint text-brand-dark text-[10px] font-black px-2 py-0.5 rounded uppercase border border-brand-border">
                  Candidate Enrollment
                </span>
              </div>
              <p className="text-xs text-brand-muted">Training &amp; Placement Directorate • Student Registration</p>
            </div>
          </div>

          <h1 className="text-3xl font-black text-brand-dark tracking-tight pt-2">
            Register for Campus Placement Drive
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted max-w-xl mx-auto">
            Create your verified student candidate dossier. Your academic metrics and resume will be stored in the persistent database for eligibility checking by recruitment drives.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleAutofillDemo}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-brand-border text-xs font-bold text-brand-blue hover:text-brand-dark hover:border-brand-blue shadow-xs transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Autofill Sample Student Dossier</span>
            </button>
          </div>
        </div>

        {/* Error Notice if any */}
        {errorMessage && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-3 shadow-xs">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" />
            <div>
              <div className="font-bold text-sm">Registration Incomplete</div>
              <p className="mt-0.5">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Main Registration Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border border-brand-border shadow-card space-y-8">
          {/* SECTION 1: Personal & Authentication */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-brand-border">
              <div className="w-8 h-8 rounded-xl bg-brand-dark text-brand-gold flex items-center justify-center font-bold text-xs">
                1
              </div>
              <div>
                <h2 className="text-base font-black text-brand-dark">Account &amp; Personal Credentials</h2>
                <p className="text-xs text-brand-muted">Used for institutional single sign-on and placement notifications.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Candidate Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Devansh Saxena"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-brand-ivory/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Campus Webmail *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. devansh.s@campus.edu"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-brand-ivory/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Contact Phone *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-brand-ivory/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Password *</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-brand-ivory/50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-dark"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Confirm Password *</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-brand-ivory/50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: Academic Metrics & Eligibility */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-brand-border">
              <div className="w-8 h-8 rounded-xl bg-brand-dark text-brand-gold flex items-center justify-center font-bold text-xs">
                2
              </div>
              <div>
                <h2 className="text-base font-black text-brand-dark">Academic Dossier &amp; Eligibility Parameters</h2>
                <p className="text-xs text-brand-muted">Used for algorithmic job cutoff checking against Super Dream and Dream drives.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">University Roll Number *</label>
                <input
                  type="text"
                  required
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value.toUpperCase())}
                  placeholder="e.g. 21BCE1098"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-brand-ivory/50 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Degree Program *</label>
                <select
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50"
                >
                  <option value="B.Tech">B.Tech (Bachelor of Technology)</option>
                  <option value="M.Tech">M.Tech (Master of Technology)</option>
                  <option value="MCA">MCA (Master of Computer Applications)</option>
                  <option value="Dual Degree">B.Tech + M.Tech Dual Degree</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Graduation Batch *</label>
                <select
                  value={batchYear}
                  onChange={(e) => setBatchYear(parseInt(e.target.value) || 2026)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50"
                >
                  <option value={2026}>Class of 2026 (Final Year)</option>
                  <option value={2027}>Class of 2027 (Pre-Final Year)</option>
                </select>
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Department &amp; Branch *</label>
                <select
                  value={branch}
                  onChange={(e) => {
                    setBranch(e.target.value);
                    if (e.target.value.includes('Computer')) setDepartment('School of Computer Science & Engineering');
                    else if (e.target.value.includes('Information')) setDepartment('School of Information Technology');
                    else if (e.target.value.includes('Electronics')) setDepartment('School of Electronics & Communication');
                    else if (e.target.value.includes('Mechanical')) setDepartment('School of Mechanical Engineering');
                    else if (e.target.value.includes('Electrical')) setDepartment('School of Electrical Engineering');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50"
                >
                  <option value="Computer Science and Engineering">Computer Science and Engineering (CSE)</option>
                  <option value="Information Technology">Information Technology (IT)</option>
                  <option value="Electronics and Communication Engineering">Electronics and Communication Engineering (ECE)</option>
                  <option value="Mechanical Engineering">Mechanical Engineering (ME)</option>
                  <option value="Electrical Engineering">Electrical Engineering (EE)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Current Semester *</label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(parseInt(e.target.value) || 7)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50"
                >
                  <option value={7}>Semester 7 (Placement Phase 1)</option>
                  <option value={8}>Semester 8 (Placement Phase 2)</option>
                  <option value={6}>Semester 6 (Internship Drives)</option>
                </select>
              </div>

              {/* Academic Scores */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Cumulative CGPA (out of 10) *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  required
                  value={cgpa}
                  onChange={(e) => setCgpa(parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50 font-bold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">10th Standard % *</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  required
                  value={tenthPercent}
                  onChange={(e) => setTenthPercent(parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">12th Standard % *</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  required
                  value={twelfthPercent}
                  onChange={(e) => setTwelfthPercent(parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Active Standing Backlogs *</label>
                <select
                  value={activeBacklogs}
                  onChange={(e) => setActiveBacklogs(parseInt(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50 font-bold"
                >
                  <option value={0}>0 (Zero Backlogs - Tier 1 Eligible)</option>
                  <option value={1}>1 Active Backlog</option>
                  <option value={2}>2 Active Backlogs</option>
                  <option value={3}>3+ Active Backlogs</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Previously Cleared Backlogs</label>
                <input
                  type="number"
                  min="0"
                  value={clearedBacklogs}
                  onChange={(e) => setClearedBacklogs(parseInt(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Default Resume File</label>
                <input
                  type="text"
                  value={resumeFileName}
                  onChange={(e) => setResumeFileName(e.target.value)}
                  placeholder="e.g. Resume_2026.pdf"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50 font-mono"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: Career & Skills */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-brand-border">
              <div className="w-8 h-8 rounded-xl bg-brand-dark text-brand-gold flex items-center justify-center font-bold text-xs">
                3
              </div>
              <div>
                <h2 className="text-base font-black text-brand-dark">Technical Skills &amp; Career Objective</h2>
                <p className="text-xs text-brand-muted">Used by corporate recruiters during candidate filtering and shortlisting.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Technical Skills (comma-separated) *</label>
                <input
                  type="text"
                  required
                  value={skillsString}
                  onChange={(e) => setSkillsString(e.target.value)}
                  placeholder="e.g. React, TypeScript, Python, SQL, Docker, AWS"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-brand-dark">Preferred Job Roles</label>
                  <input
                    type="text"
                    value={preferredRolesString}
                    onChange={(e) => setPreferredRolesString(e.target.value)}
                    placeholder="e.g. Software Engineer, SRE, Data Analyst"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-brand-dark">Preferred Work Locations</label>
                  <input
                    type="text"
                    value={preferredLocationsString}
                    onChange={(e) => setPreferredLocationsString(e.target.value)}
                    placeholder="e.g. Bengaluru, Hyderabad, Remote"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-brand-dark">Career Summary / Bio</label>
                <textarea
                  rows={3}
                  value={careerSummary}
                  onChange={(e) => setCareerSummary(e.target.value)}
                  placeholder="Brief summary of your academic background, strengths, and career ambitions..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs text-brand-dark outline-none focus:border-brand-blue bg-brand-ivory/50 leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* SECTION 4: Terms & Submission */}
          <div className="pt-2 border-t border-brand-border space-y-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-1 w-4 h-4 rounded text-brand-dark focus:ring-brand-blue border-brand-border"
              />
              <span className="text-xs text-brand-muted leading-relaxed select-none">
                I hereby declare that all academic scores (CGPA, 10th, 12th) and backlog disclosures submitted above are true and verifiable against institutional examination records. I agree to adhere to the{' '}
                <strong className="text-brand-dark font-semibold">T&amp;P Cell Placement Bylaws and Single Offer Acceptance Rules</strong>.
              </span>
            </label>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 px-6 rounded-2xl bg-brand-dark hover:bg-brand-midnight text-white font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 group"
              >
                {isLoading ? (
                  <span>Registering Candidate in Database...</span>
                ) : (
                  <>
                    <span>Complete Enrollment &amp; Enter Student Dashboard</span>
                    <ArrowRight className="w-4 h-4 text-brand-gold group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>

            <div className="text-center pt-2">
              <span className="text-xs text-brand-muted">Already registered with the Placement Directorate? </span>
              <button
                type="button"
                onClick={() => navigateTo('/login')}
                className="text-xs font-bold text-brand-blue hover:underline"
              >
                Sign In to Campus Portal
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
