import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileText,
  Download,
  Plus,
  Calendar,
  CheckCircle2,
  FileCheck,
  TrendingUp,
  Building2,
  Users,
  Shield,
  Clock
} from 'lucide-react';

export const AdminReports: React.FC = () => {
  const { reports, generateReport, addToast } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<any>('Placement Statistics');
  const [format, setFormat] = useState<'PDF' | 'CSV' | 'XLSX'>('PDF');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      addToast('Missing Title', 'Please provide a title for the placement report.', 'warning');
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      generateReport(title, category, format);
      setIsGenerating(false);
      setTitle('');
    }, 600);
  };

  const handleDownload = (reportTitle: string, fileFormat: string) => {
    addToast('Report Downloaded', `Successfully compiled and downloaded "${reportTitle}.${fileFormat.toLowerCase()}".`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-brand-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
            Directorate Reports &amp; Accreditation Exports
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Generate certified NIRF, NAAC, NBA placement reports and export cohort analytics in standard formats.
          </p>
        </div>
      </div>

      {/* Generator Card */}
      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-subtle space-y-6">
        <div className="border-b border-brand-border pb-4">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-brand-mint text-brand-dark rounded-xl">
              <FileText className="w-5 h-5 text-brand-emerald" />
            </span>
            <h2 className="text-lg font-extrabold text-brand-dark">Generate Custom Placement Report</h2>
          </div>
          <p className="text-xs text-brand-muted mt-1">
            Specify data parameters, institutional filters, and accreditation targets.
          </p>
        </div>

        <form onSubmit={handleCreateReport} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <label className="block font-bold text-brand-dark mb-1">Report Title / Label</label>
              <input
                type="text"
                required
                placeholder="e.g. NIRF 2026 Campus Placement Table"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-1">Accreditation / Analysis Category</label>
              <select
                value={category}
                onChange={(e: any) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
              >
                <option value="Placement Statistics">Overall Placement Statistics</option>
                <option value="Branch Analysis">Branch &amp; Discipline CTC Breakdown</option>
                <option value="Company Hiring">Corporate Partner Hiring Summary</option>
                <option value="Salary Metrics">Salary &amp; Compensation Distribution</option>
                <option value="Compliance & NIRF">Compliance &amp; NIRF / NAAC Export</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-1">Export Document Format</label>
              <div className="grid grid-cols-3 gap-2">
                {(['PDF', 'CSV', 'XLSX'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormat(fmt)}
                    className={`py-2.5 rounded-xl font-bold border text-xs transition-all ${
                      format === fmt
                        ? 'bg-brand-emerald text-brand-dark border-brand-emerald shadow-xs'
                        : 'bg-brand-ivory text-brand-muted border-brand-border hover:bg-slate-100'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isGenerating}
              className="px-6 py-2.5 rounded-xl bg-brand-dark hover:bg-brand-midnight text-white text-xs font-bold shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-brand-emerald border-t-transparent rounded-full animate-spin" />
                  <span>Compiling Certified Data...</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 text-brand-emerald" />
                  <span>Generate Report Document</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Preset Fast Exports */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-white rounded-2xl border border-brand-border shadow-subtle flex items-start gap-4">
          <div className="p-3 bg-brand-mint text-brand-dark rounded-xl shrink-0">
            <TrendingUp className="w-5 h-5 text-brand-emerald" />
          </div>
          <div className="space-y-1.5 flex-1">
            <h4 className="font-bold text-sm text-brand-dark">NAAC Criterion V Table</h4>
            <p className="text-xs text-brand-muted">Standard 5.2.1 student progression to employment.</p>
            <button
              onClick={() => handleDownload('NAAC_5.2.1_Report_2026', 'PDF')}
              className="text-xs font-bold text-brand-emerald hover:underline flex items-center gap-1 pt-1"
            >
              <Download className="w-3 h-3" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-brand-border shadow-subtle flex items-start gap-4">
          <div className="p-3 bg-brand-mint text-brand-dark rounded-xl shrink-0">
            <Building2 className="w-5 h-5 text-brand-emerald" />
          </div>
          <div className="space-y-1.5 flex-1">
            <h4 className="font-bold text-sm text-brand-dark">Recruiter Hiring Funnel</h4>
            <p className="text-xs text-brand-muted">Conversion rates across technical &amp; HR rounds.</p>
            <button
              onClick={() => handleDownload('Recruiter_Funnel_2026', 'CSV')}
              className="text-xs font-bold text-brand-emerald hover:underline flex items-center gap-1 pt-1"
            >
              <Download className="w-3 h-3" />
              <span>Download CSV</span>
            </button>
          </div>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-brand-border shadow-subtle flex items-start gap-4">
          <div className="p-3 bg-brand-mint text-brand-dark rounded-xl shrink-0">
            <Users className="w-5 h-5 text-brand-emerald" />
          </div>
          <div className="space-y-1.5 flex-1">
            <h4 className="font-bold text-sm text-brand-dark">Unplaced Candidates Audit</h4>
            <p className="text-xs text-brand-muted">List of unplaced students for remedial training.</p>
            <button
              onClick={() => handleDownload('Unplaced_Students_Audit_2026', 'XLSX')}
              className="text-xs font-bold text-brand-emerald hover:underline flex items-center gap-1 pt-1"
            >
              <Download className="w-3 h-3" />
              <span>Download XLSX</span>
            </button>
          </div>
        </div>
      </div>

      {/* Reports Vault Table */}
      <div className="bg-white rounded-3xl border border-brand-border shadow-subtle p-6 space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-brand-border">
          <div>
            <h3 className="font-extrabold text-base text-brand-dark">Generated Institutional Reports</h3>
            <p className="text-xs text-brand-muted mt-0.5">
              Certified reports stored in institutional placement vault.
            </p>
          </div>
          <span className="text-xs font-bold text-brand-muted">{reports.length} Reports Archival</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-brand-border text-brand-muted uppercase text-[10px] tracking-wider bg-brand-ivory/60">
                <th className="py-3 px-4 rounded-l-xl">Document Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Format</th>
                <th className="py-3 px-4">File Size</th>
                <th className="py-3 px-4">Generated Date</th>
                <th className="py-3 px-4 rounded-r-xl text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {reports.map((rep) => (
                <tr key={rep.id} className="hover:bg-brand-ivory/40 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-brand-dark">
                    <div className="flex items-center gap-2">
                      <FileCheck className="w-4 h-4 text-brand-emerald shrink-0" />
                      <span>{rep.title}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-brand-muted">
                    <span className="bg-brand-ivory border border-brand-border px-2 py-0.5 rounded text-[11px] font-medium">
                      {rep.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="bg-brand-mint text-brand-dark px-2 py-0.5 rounded font-black text-[10px] border border-brand-emerald/30">
                      {rep.format}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-brand-muted text-[11px] font-mono">
                    {rep.fileSize}
                  </td>
                  <td className="py-3.5 px-4 text-brand-muted text-[11px]">
                    {rep.generatedDate}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleDownload(rep.title, rep.format)}
                      className="px-3 py-1.5 bg-brand-dark hover:bg-brand-midnight text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 ml-auto transition-all"
                    >
                      <Download className="w-3.5 h-3.5 text-brand-emerald" />
                      <span>Download</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
