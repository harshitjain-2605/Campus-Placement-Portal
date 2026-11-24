import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sliders,
  Sparkles,
  Building2,
  Send,
  HelpCircle,
  RefreshCw
} from 'lucide-react';
import { StudentProfile } from '../../types';

export const StudentEligibilityChecker: React.FC = () => {
  const { jobs, student, checkEligibility, setSelectedJob, applyToJob } = useApp();

  const [selectedJobId, setSelectedJobId] = useState<string>(jobs[0]?.id || '');
  const [testCgpa, setTestCgpa] = useState<number>(student.cgpa);
  const [testBacklogs, setTestBacklogs] = useState<number>(student.activeBacklogs);
  const [testBranch, setTestBranch] = useState<string>(student.branch);
  const [useCustomParams, setUseCustomParams] = useState<boolean>(false);

  const currentJob = jobs.find((j) => j.id === selectedJobId) || jobs[0];

  // Simulated student for custom checks
  const simulatedStudent: StudentProfile = {
    ...student,
    cgpa: useCustomParams ? testCgpa : student.cgpa,
    activeBacklogs: useCustomParams ? testBacklogs : student.activeBacklogs,
    branch: useCustomParams ? testBranch : student.branch
  };

  const { isEligible, reasons } = checkEligibility(currentJob, simulatedStudent);

  const resetToProfile = () => {
    setTestCgpa(student.cgpa);
    setTestBacklogs(student.activeBacklogs);
    setTestBranch(student.branch);
    setUseCustomParams(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="pb-4 border-b border-border">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-accent/10 text-accent text-xs font-bold px-2.5 py-0.5 rounded-full border border-accent/20 uppercase tracking-wide">
            Interactive Rule Engine
          </span>
          <span className="text-xs text-text-muted">Real-Time Evaluation</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-text tracking-tight">
          Eligibility Insights & Criteria Simulator
        </h1>
        <p className="text-xs sm:text-sm text-text-muted mt-1 max-w-2xl">
          Test your candidacy against any active campus drive, or simulate "what-if" scenarios by modifying CGPA thresholds and backlog counts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Job Selector & Scenario Simulator */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card-themed p-6 space-y-4">
            <h3 className="font-bold text-sm text-text flex items-center gap-2">
              <Building2 className="w-4 h-4 text-primary" />
              1. Select Recruitment Drive
            </h3>

            <div>
              <label className="block text-xs font-semibold text-text mb-1">Active Campus Drive</label>
              <select
                value={selectedJobId}
                onChange={(e) => setSelectedJobId(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-surface-alt border border-border rounded-xl font-medium text-text focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.companyName} — {job.roleTitle} ({job.ctc})
                  </option>
                ))}
              </select>
            </div>

            {/* Target Job Quick Snapshot */}
            <div className="p-3.5 rounded-xl bg-surface-alt border border-border text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Recruiter:</span>
                <span className="font-bold text-text">{currentJob.companyName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Compensation:</span>
                <span className="font-extrabold text-success">{currentJob.ctc}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Tier Category:</span>
                <span className="font-bold text-primary">{currentJob.tier}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Min CGPA Required:</span>
                <span className="font-bold text-text">{currentJob.eligibility.minCgpa} CGPA</span>
              </div>
            </div>
          </div>

          {/* Scenario Testing Simulator Box */}
          <div className="card-themed p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-text flex items-center gap-2">
                <Sliders className="w-4 h-4 text-accent" />
                2. Test Custom Parameters
              </h3>
              {useCustomParams && (
                <button
                  onClick={resetToProfile}
                  className="text-[11px] text-primary hover:underline flex items-center gap-1 font-semibold"
                >
                  <RefreshCw className="w-3 h-3" />
                  Reset to Profile
                </button>
              )}
            </div>

            <p className="text-xs text-text-muted leading-relaxed">
              Experiment with different GPA projections or backlog counts to test future drive eligibility.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-semibold text-text mb-1">
                  <span>Simulated CGPA:</span>
                  <span className="text-primary font-bold">{testCgpa.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="5.0"
                  max="10.0"
                  step="0.05"
                  value={testCgpa}
                  onChange={(e) => {
                    setTestCgpa(parseFloat(e.target.value));
                    setUseCustomParams(true);
                  }}
                  className="w-full accent-primary"
                />
              </div>

              <div>
                <label className="block font-semibold text-text mb-1">Active Backlogs:</label>
                <div className="flex items-center gap-2">
                  {[0, 1, 2, 3].map((b) => (
                    <button
                      key={b}
                      onClick={() => {
                        setTestBacklogs(b);
                        setUseCustomParams(true);
                      }}
                      className={`flex-1 py-1.5 rounded-lg font-bold border transition-all ${
                        testBacklogs === b
                          ? 'bg-primary text-primary-text border-primary'
                          : 'bg-surface-alt text-text-muted border-border hover:bg-surface'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-text mb-1">Engineering Branch:</label>
                <select
                  value={testBranch}
                  onChange={(e) => {
                    setTestBranch(e.target.value);
                    setUseCustomParams(true);
                  }}
                  className="w-full px-2.5 py-2 bg-surface-alt border border-border rounded-xl text-xs text-text focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="Computer Science and Engineering">Computer Science and Engineering</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Electronics and Communication">Electronics and Communication</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Real-time Evaluation Results */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Verdict Card */}
          <div
            className={`p-6 rounded-3xl border shadow-subtle ${
              isEligible
                ? 'bg-success/10 border-success/30'
                : 'bg-danger/10 border-danger/30'
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                  isEligible ? 'bg-success text-white' : 'bg-danger text-white'
                }`}
              >
                {isEligible ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
              </div>

              <div className="space-y-1">
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    isEligible ? 'bg-success/20 text-success border border-success/30' : 'bg-danger/20 text-danger border border-danger/30'
                  }`}
                >
                  {isEligible ? 'VERIFIED: ELIGIBLE' : 'DISQUALIFICATION DETECTED'}
                </span>
                <h2 className="text-xl font-bold text-text">
                  {isEligible
                    ? `You Qualify for ${currentJob.companyName} (${currentJob.ctc})`
                    : `Disqualified from ${currentJob.companyName}`}
                </h2>
                <p className="text-xs text-text-muted leading-relaxed">
                  {isEligible
                    ? `Your metrics satisfy all criteria set by ${currentJob.companyName} campus recruiting.`
                    : `Your candidate profile violates one or more hard requirements set by the recruiter.`}
                </p>
              </div>
            </div>

            {/* Criteria Detailed Breakdown List */}
            <div className="mt-6 pt-6 border-t border-border space-y-3">
              <h4 className="text-xs font-bold text-text uppercase tracking-wider">
                Criteria Evaluation Breakdown
              </h4>

              <div className="space-y-2">
                {reasons.map((r, i) => (
                  <div
                    key={i}
                    className="card-themed p-3.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      {r.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-danger shrink-0" />
                      )}
                      <div>
                        <span className="font-bold text-text block">{r.label}</span>
                        <span className="text-[11px] text-text-muted">
                          Threshold: <strong className="text-text">{r.requiredVal}</strong>
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`font-bold ${r.passed ? 'text-success' : 'text-danger'}`}>
                        {r.studentVal}
                      </span>
                      <span className="block text-[10px] uppercase font-bold text-text-muted">
                        {r.passed ? 'PASSED' : 'FAILED'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Action */}
            <div className="mt-6 pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-text-muted">
                Evaluation calculated using university placement rules.
              </span>

              {isEligible && (
                <button
                  onClick={() => {
                    applyToJob(currentJob);
                  }}
                  className="btn-primary text-xs py-2.5 px-5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Register for this Drive Now</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
