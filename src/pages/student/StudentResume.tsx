import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileText,
  Upload,
  Download,
  CheckCircle2,
  AlertCircle,
  Eye,
  RefreshCw,
  Sparkles,
  ShieldCheck,
  Check
} from 'lucide-react';

export const StudentResume: React.FC = () => {
  const { student, updateStudent, addToast } = useApp();
  const [isUploading, setIsUploading] = useState(false);

  const handleUploadResume = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      const todayStr = new Date().toISOString().split('T')[0];
      const newFile = `${student.name.replace(' ', '_')}_Final_Resume.pdf`;
      updateStudent({
        resumeFileName: newFile,
        resumeUploadDate: todayStr
      });
      addToast(
        'Resume Replaced Successfully',
        `Updated ${newFile} (280 KB). Formatted for automated company ATS parsing.`,
        'success'
      );
    }, 600);
  };

  const checklistItems = [
    { title: 'Standard PDF Format', desc: 'File encoded in standard PDF/A specification without password protection.', passed: true },
    { title: 'ATS Parser Friendly', desc: 'Single-column text layout without tables or rasterized images for high OCR accuracy.', passed: true },
    { title: 'Quantifiable Engineering Metrics', desc: 'Projects contain performance throughput, metrics, and technology stacks.', passed: true },
    { title: 'Verified Academic Scores', desc: 'Contains certified 10th, 12th, and current degree CGPA matching college records.', passed: true },
    { title: 'Live Project Links Included', desc: 'GitHub repository and live demo links are clickable and verified.', passed: true },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="pb-4 border-b border-border">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-accent/10 text-accent text-xs font-bold px-2.5 py-0.5 rounded-full border border-accent/20 uppercase tracking-wide">
            Verified Document Bank
          </span>
          <span className="text-xs text-text-muted">Standardized PDF</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-text tracking-tight">
          Resume & Document Management
        </h1>
        <p className="text-xs sm:text-sm text-text-muted mt-1">
          Upload, preview, and update your primary resume transmitted automatically when registering for campus recruitment drives.
        </p>
      </div>

      {/* Main Resume Card */}
      <div className="card-themed p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary text-primary-text flex items-center justify-center font-black text-xl shadow-md border border-border">
              PDF
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-text">{student.resumeFileName}</h3>
                <span className="bg-accent/10 text-accent text-[10px] font-bold px-2 py-0.5 rounded-full border border-accent/20">
                  Active Primary
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted mt-1">
                <span>Uploaded on: <strong>{student.resumeUploadDate}</strong></span>
                <span>•</span>
                <span>Size: <strong>312 KB</strong></span>
                <span>•</span>
                <span>Max allowed: 5.0 MB</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={() => addToast('Download Triggered', `Downloaded ${student.resumeFileName}.`, 'info')}
              className="btn-secondary text-xs flex-1 sm:flex-none"
            >
              <Download className="w-4 h-4 text-text" />
              <span>Download</span>
            </button>

            <button
              onClick={handleUploadResume}
              disabled={isUploading}
              className="btn-primary text-xs flex-1 sm:flex-none"
            >
              <Upload className="w-4 h-4" />
              <span>{isUploading ? 'Uploading...' : 'Upload New Version'}</span>
            </button>
          </div>
        </div>

        {/* Mock PDF Document Preview */}
        <div className="rounded-2xl border border-border bg-surface-alt p-6 sm:p-8 space-y-4 font-mono text-xs text-text">
          <div className="border-b border-border pb-3 text-center">
            <h2 className="text-base font-bold text-text uppercase tracking-wider">{student.name}</h2>
            <p className="text-[11px] text-text-muted mt-0.5">
              {student.email} • {student.phone} • {student.rollNumber} • {student.linkedinUrl}
            </p>
          </div>

          <div className="space-y-1">
            <h4 className="font-bold text-[11px] text-text uppercase tracking-wider border-b border-border pb-0.5">
              Education
            </h4>
            <div className="flex justify-between font-semibold">
              <span>{student.college} — {student.degree} in {student.branch}</span>
              <span>2022 – {student.batchYear}</span>
            </div>
            <div className="text-[11px] text-text-muted">
              Cumulative CGPA: <strong className="text-text">{student.cgpa} / 10.0</strong> • Class 12: {student.twelfthPercent}% • Class 10: {student.tenthPercent}%
            </div>
          </div>

          <div className="space-y-1">
            <h4 className="font-bold text-[11px] text-text uppercase tracking-wider border-b border-border pb-0.5">
              Technical Competencies
            </h4>
            <p className="text-[11px] text-text-muted leading-relaxed font-sans">
              <strong className="text-text">Languages & Frameworks:</strong> {student.skills.join(', ')}
            </p>
          </div>

          <div className="space-y-1">
            <h4 className="font-bold text-[11px] text-text uppercase tracking-wider border-b border-border pb-0.5">
              Engineering Projects
            </h4>
            {student.projects.map((p, i) => (
              <div key={i} className="space-y-0.5 font-sans">
                <div className="flex justify-between font-bold text-xs text-text">
                  <span>{p.title}</span>
                  <span className="text-[10px] text-accent font-semibold">{p.technologies.join(' • ')}</span>
                </div>
                <p className="text-[11px] text-text-muted leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ATS & Placement Cell Checklist */}
      <div className="card-themed p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-accent" />
          <h3 className="font-bold text-base text-text">Placement Cell ATS Audit Checklist</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {checklistItems.map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-surface-alt border border-border flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <div>
                <h4 className="font-bold text-text">{item.title}</h4>
                <p className="text-[11px] text-text-muted mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
