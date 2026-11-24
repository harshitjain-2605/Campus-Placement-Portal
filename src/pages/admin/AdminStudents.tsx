import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { mockStudentRoster } from '../../mockData';
import {
  Users,
  Search,
  Download,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  Award,
  Sparkles,
  ArrowRight,
  Eye
} from 'lucide-react';

export const AdminStudents: React.FC = () => {
  const { addToast, navigateTo } = useApp();

  const [search, setSearch] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [minCgpa, setMinCgpa] = useState('');
  const [sortBy, setSortBy] = useState<'cgpa' | 'name' | 'roll'>('cgpa');

  const filteredStudents = useMemo(() => {
    return mockStudentRoster.filter((s) => {
      if (selectedBranch !== 'all' && s.branch !== selectedBranch) return false;
      if (selectedStatus !== 'all' && s.status !== selectedStatus) return false;
      if (selectedYear !== 'all' && s.year.toString() !== selectedYear) return false;
      if (minCgpa && s.cgpa < parseFloat(minCgpa)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return s.name.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'cgpa') return b.cgpa - a.cgpa;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return a.roll.localeCompare(b.roll);
    });
  }, [search, selectedBranch, selectedStatus, selectedYear, minCgpa, sortBy]);

  const handleExportCsv = () => {
    // Generate CSV content
    const headers = 'Name,Roll Number,Branch,Graduation Year,CGPA,Backlogs,Placement Status,Accepted Company\n';
    const rows = filteredStudents
      .map((s) => `"${s.name}","${s.roll}","${s.branch}",${s.year},${s.cgpa},${s.backlogs},"${s.status}","${s.company || 'N/A'}"`)
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Candidates_Manifest_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    addToast('Candidate Manifest Exported', `Generated CSV manifest containing ${filteredStudents.length} candidate records.`, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-brand-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
            Registered Student Roster
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Browse verified academic credentials, filter candidate cohorts, and export recruiter-ready manifests.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="px-4 py-2 bg-brand-emerald hover:bg-emerald-400 text-brand-dark rounded-xl text-xs font-black shadow-sm transition-all flex items-center gap-1.5"
        >
          <Download className="w-4 h-4" />
          <span>Export Filtered Candidates (CSV)</span>
        </button>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-white p-5 rounded-3xl border border-brand-border shadow-subtle space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search candidate name, roll number, or institutional email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-brand-ivory border border-brand-border rounded-xl focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="px-3 py-2 bg-brand-ivory border border-brand-border rounded-xl text-xs font-semibold text-slate-700 focus:bg-white"
            >
              <option value="all">All Academic Branches</option>
              <option value="CSE">CSE</option>
              <option value="IT">IT</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
              <option value="ME">ME</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 bg-brand-ivory border border-brand-border rounded-xl text-xs font-semibold text-slate-700 focus:bg-white"
            >
              <option value="all">All Placement Statuses</option>
              <option value="Placed">Placed</option>
              <option value="In Process">In Process</option>
              <option value="Unplaced">Unplaced</option>
            </select>

            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-brand-ivory border border-brand-border rounded-xl text-xs font-semibold text-slate-700 focus:bg-white"
            >
              <option value="cgpa">Sort: Highest CGPA</option>
              <option value="name">Sort: Name (A-Z)</option>
              <option value="roll">Sort: Roll Number</option>
            </select>
          </div>
        </div>
      </div>

      {/* Student Table */}
      <div className="bg-white rounded-3xl border border-brand-border shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-brand-ivory border-b border-brand-border text-slate-500 uppercase tracking-wider font-bold">
              <tr>
                <th className="px-5 py-4">Student Name</th>
                <th className="px-4 py-4">Enrollment ID</th>
                <th className="px-4 py-4">Branch</th>
                <th className="px-4 py-4">Grad Year</th>
                <th className="px-4 py-4">CGPA</th>
                <th className="px-4 py-4">Backlogs</th>
                <th className="px-4 py-4">Profile Score</th>
                <th className="px-4 py-4">Placement Status</th>
                <th className="px-4 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredStudents.map((std) => {
                let badgeClass = 'bg-brand-mint text-brand-dark border-brand-emerald/30';
                if (std.status === 'Placed') badgeClass = 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold';
                if (std.status === 'Unplaced') badgeClass = 'bg-rose-100 text-rose-900 border-rose-300';

                return (
                  <tr key={std.id} className="hover:bg-brand-ivory/60 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-brand-dark text-brand-emerald font-extrabold flex items-center justify-center text-[10px]">
                          {std.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <span className="font-bold text-brand-dark block">{std.name}</span>
                          <span className="text-[10px] text-brand-muted">{std.email}</span>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 font-mono text-slate-600 font-semibold">{std.roll}</td>
                    <td className="px-4 py-3.5">
                      <span className="bg-brand-ivory text-brand-dark px-2 py-0.5 rounded-md font-bold text-[10px] border border-brand-border">
                        {std.branch}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{std.year}</td>
                    <td className="px-4 py-3.5 font-extrabold text-brand-dark text-xs">{std.cgpa}</td>
                    <td className="px-4 py-3.5">
                      <span className={std.backlogs === 0 ? 'text-brand-success font-bold' : 'text-amber-700 font-bold'}>
                        {std.backlogs}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-brand-emerald">{std.profileCompletion}%</span>
                        <div className="w-12 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-brand-emerald h-full rounded-full" style={{ width: `${std.profileCompletion}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] border ${badgeClass}`}>
                        {std.status}
                      </span>
                      {std.company && (
                        <div className="text-[10px] text-brand-success font-bold mt-0.5 truncate max-w-[140px]">
                          {std.company}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        onClick={() => navigateTo(`/admin/students/${std.id}`)}
                        className="px-3 py-1 bg-brand-dark hover:bg-slate-900 text-brand-emerald rounded-lg text-xs font-bold transition-all border border-brand-emerald/30"
                      >
                        Inspect Dossier
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
