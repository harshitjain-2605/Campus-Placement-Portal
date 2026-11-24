import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  GraduationCap,
  Award,
  FileText,
  Briefcase,
  Code2,
  ExternalLink,
  Save,
  Sparkles,
  CheckCircle2,
  Download,
  Upload,
  Plus,
  Trash2,
  Calendar,
  MapPin,
  Mail,
  Phone,
  Link,
  Github,
  Linkedin,
  AlertCircle
} from 'lucide-react';

export const StudentProfile: React.FC = () => {
  const { student, updateStudent, profileCompletionPercentage, addToast } = useApp();

  const [activeTab, setActiveTab] = useState<'personal' | 'academic' | 'skills' | 'summary' | 'resume'>('personal');

  // Personal Info Form State
  const [name, setName] = useState(student.name);
  const [email, setEmail] = useState(student.email);
  const [phone, setPhone] = useState(student.phone);
  const [dob, setDob] = useState(student.dateOfBirth || '2003-08-14');
  const [address, setAddress] = useState(student.address || 'Room 312, Boys Hostel B, University Campus');
  const [linkedin, setLinkedin] = useState(student.linkedinUrl);
  const [github, setGithub] = useState(student.githubUrl);
  const [portfolio, setPortfolio] = useState(student.portfolioUrl);

  // Academic Info Form State
  const [college, setCollege] = useState(student.college);
  const [degree, setDegree] = useState(student.degree);
  const [branch, setBranch] = useState(student.branch);
  const [semester, setSemester] = useState(student.semester.toString());
  const [graduationYear, setGraduationYear] = useState(student.batchYear.toString());
  const [cgpa, setCgpa] = useState(student.cgpa.toString());
  const [backlogs, setBacklogs] = useState(student.activeBacklogs.toString());

  // Skills
  const [newSkill, setNewSkill] = useState('');

  // Career Summary
  const [careerSummary, setCareerSummary] = useState(student.careerSummary);

  const handleSaveAll = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    updateStudent({
      name,
      email,
      phone,
      dateOfBirth: dob,
      address,
      linkedinUrl: linkedin,
      githubUrl: github,
      portfolioUrl: portfolio,
      college,
      degree,
      branch,
      semester: parseInt(semester) || 7,
      batchYear: parseInt(graduationYear) || 2026,
      cgpa: parseFloat(cgpa) || 8.0,
      activeBacklogs: parseInt(backlogs) || 0,
      careerSummary
    });
  };

  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    if (student.skills.includes(newSkill.trim())) return;
    updateStudent({
      skills: [...student.skills, newSkill.trim()]
    });
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    updateStudent({
      skills: student.skills.filter((s) => s !== skillToRemove)
    });
  };

  const handleSimulatedResumeUpload = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    const newFileName = `${name.replace(' ', '_')}_Resume_Updated.pdf`;
    updateStudent({
      resumeFileName: newFileName,
      resumeUploadDate: todayStr
    });
    addToast('Resume Uploaded Successfully', `Uploaded ${newFileName} (312 KB). Verified for campus placement applications.`, 'success');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Profile Header Card */}
      <div className="card-themed p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center font-extrabold text-2xl shadow-xs border border-primary/30">
            {student.name.split(' ').map((n) => n[0]).join('')}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-text">{student.name}</h1>
              <span className="bg-success/10 text-success text-xs font-bold px-2.5 py-0.5 rounded-full border border-success/30 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified Candidate
              </span>
            </div>
            <p className="text-xs text-text-muted mt-1">
              Roll No: {student.rollNumber} • {student.degree} {student.branch} • Class of {student.batchYear}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-[11px] text-text-muted font-bold block uppercase tracking-wider">Profile Score</span>
            <span className="text-2xl font-extrabold text-primary">{profileCompletionPercentage}%</span>
          </div>
          <button
            onClick={() => handleSaveAll()}
            className="btn-primary text-xs py-2.5 px-5"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex items-center gap-2 border-b border-border pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('personal')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'personal'
              ? 'bg-primary text-white shadow-xs'
              : 'text-text-muted hover:text-text hover:bg-surface-alt'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Personal Information</span>
        </button>

        <button
          onClick={() => setActiveTab('academic')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'academic'
              ? 'bg-primary text-white shadow-xs'
              : 'text-text-muted hover:text-text hover:bg-surface-alt'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Academic Records</span>
        </button>

        <button
          onClick={() => setActiveTab('skills')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'skills'
              ? 'bg-primary text-white shadow-xs'
              : 'text-text-muted hover:text-text hover:bg-surface-alt'
          }`}
        >
          <Code2 className="w-4 h-4" />
          <span>Skills Chips</span>
        </button>

        <button
          onClick={() => setActiveTab('summary')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'summary'
              ? 'bg-primary text-white shadow-xs'
              : 'text-text-muted hover:text-text hover:bg-surface-alt'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Career Summary</span>
        </button>

        <button
          onClick={() => setActiveTab('resume')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'resume'
              ? 'bg-primary text-white shadow-xs'
              : 'text-text-muted hover:text-text hover:bg-surface-alt'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Resume Manager</span>
        </button>
      </div>

      {/* Tab 1: Personal Information */}
      {activeTab === 'personal' && (
        <form onSubmit={handleSaveAll} className="card-themed p-6 sm:p-8 space-y-6 text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div>
              <h3 className="font-bold text-sm text-text">Candidate Personal Details</h3>
              <p className="text-text-muted">Used for company communication and recruiter identity validation</p>
            </div>
            <button
              type="submit"
              className="btn-primary text-xs py-2 px-4"
            >
              Save Personal Info
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-text mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-themed w-full text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-text mb-1">Institutional Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-themed w-full text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-text mb-1">Primary Phone Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input-themed w-full text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-text mb-1">Date of Birth</label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="input-themed w-full text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-text mb-1">Hostel / Campus Residential Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="input-themed w-full text-xs"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-border space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-text">Online Profiles &amp; Portfolios</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold text-text mb-1">LinkedIn URL</label>
                <input
                  type="url"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="input-themed w-full text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-text mb-1">GitHub URL</label>
                <input
                  type="url"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className="input-themed w-full text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-text mb-1">Portfolio Website</label>
                <input
                  type="url"
                  value={portfolio}
                  onChange={(e) => setPortfolio(e.target.value)}
                  className="input-themed w-full text-xs"
                />
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Tab 2: Academic Information */}
      {activeTab === 'academic' && (
        <form onSubmit={handleSaveAll} className="card-themed p-6 sm:p-8 space-y-6 text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div>
              <h3 className="font-bold text-sm text-text">Institutional Academic Qualifications</h3>
              <p className="text-text-muted">Used by the smart eligibility checker to evaluate company thresholds</p>
            </div>
            <button
              type="submit"
              className="btn-primary text-xs py-2 px-4"
            >
              Save Academic Records
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-text mb-1">College / Institute</label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="input-themed w-full text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-text mb-1">Degree Program</label>
              <input
                type="text"
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                className="input-themed w-full text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-text mb-1">Department / Branch</label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="input-themed w-full text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
            <div>
              <label className="block font-semibold text-text mb-1">Current Semester</label>
              <input
                type="number"
                min="1"
                max="8"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="input-themed w-full text-xs font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold text-text mb-1">Graduation Batch Year</label>
              <input
                type="number"
                value={graduationYear}
                onChange={(e) => setGraduationYear(e.target.value)}
                className="input-themed w-full text-xs font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold text-text mb-1">Current CGPA (Out of 10.0)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                value={cgpa}
                onChange={(e) => setCgpa(e.target.value)}
                className="input-themed w-full text-xs font-extrabold text-primary"
              />
            </div>

            <div>
              <label className="block font-semibold text-text mb-1">Active Backlogs Count</label>
              <input
                type="number"
                min="0"
                max="10"
                value={backlogs}
                onChange={(e) => setBacklogs(e.target.value)}
                className="input-themed w-full text-xs font-bold"
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 text-xs text-text flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p>
              Your academic records are currently synced with the central university placement registry. Modifying your CGPA here immediately impacts your real-time drive eligibility checks.
            </p>
          </div>
        </form>
      )}

      {/* Tab 3: Skills Chips Management */}
      {activeTab === 'skills' && (
        <div className="card-themed p-6 sm:p-8 space-y-6 text-xs">
          <div>
            <h3 className="font-bold text-sm text-text">Technical Skills &amp; Competency Chips</h3>
            <p className="text-text-muted">Recruiters filter candidate shortlists using these tagged skills</p>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add competency (e.g. Kubernetes, React, Python, Kafka)..."
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSkill();
                }
              }}
              className="input-themed flex-1 text-xs"
            />
            <button
              onClick={handleAddSkill}
              className="btn-primary text-xs py-2.5 px-5"
            >
              <Plus className="w-4 h-4" />
              Add Skill
            </button>
          </div>

          <div className="space-y-2">
            <span className="font-semibold text-text block">Tagged Competencies ({student.skills.length}):</span>
            <div className="flex flex-wrap gap-2">
              {student.skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-xl font-semibold flex items-center gap-2 shadow-xs transition-colors"
                >
                  <span>{skill}</span>
                  <button
                    onClick={() => handleRemoveSkill(skill)}
                    className="text-text-muted hover:text-danger font-bold ml-1"
                    aria-label={`Remove skill ${skill}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Career Summary */}
      {activeTab === 'summary' && (
        <form onSubmit={handleSaveAll} className="card-themed p-6 sm:p-8 space-y-4 text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div>
              <h3 className="font-bold text-sm text-text">Professional Career Summary</h3>
              <p className="text-text-muted">A short professional elevator pitch visible to reviewing campus recruiters</p>
            </div>
            <button
              type="submit"
              className="btn-primary text-xs py-2 px-4"
            >
              Save Summary
            </button>
          </div>

          <textarea
            rows={5}
            value={careerSummary}
            onChange={(e) => setCareerSummary(e.target.value)}
            placeholder="Write a brief summary of your technical interests, project achievements, and target roles..."
            className="input-themed w-full p-4 text-text leading-relaxed"
          />
        </form>
      )}

      {/* Tab 5: Resume Manager */}
      {activeTab === 'resume' && (
        <div className="card-themed p-6 sm:p-8 space-y-6 text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div>
              <h3 className="font-bold text-sm text-text">Active Placement Resume</h3>
              <p className="text-text-muted">The standardized PDF file transmitted automatically when registering for campus drives</p>
            </div>

            <button
              onClick={handleSimulatedResumeUpload}
              className="btn-primary text-xs py-2 px-4"
            >
              <Upload className="w-4 h-4" />
              Upload / Replace Resume
            </button>
          </div>

          <div className="p-6 rounded-3xl bg-surface-alt border border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary text-white font-black flex items-center justify-center text-sm shadow-xs border border-primary/30">
                PDF
              </div>
              <div>
                <h4 className="font-bold text-sm text-text">{student.resumeFileName}</h4>
                <div className="flex items-center gap-2 text-text-muted mt-1">
                  <span>Uploaded: {student.resumeUploadDate}</span>
                  <span>•</span>
                  <span>Size: 312 KB</span>
                  <span>•</span>
                  <span className="text-success font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    Placement Verified
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => addToast('Resume Download', `Downloaded ${student.resumeFileName} to local storage.`, 'info')}
                className="btn-secondary text-xs py-2 px-4"
              >
                <Download className="w-3.5 h-3.5" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentProfile;
