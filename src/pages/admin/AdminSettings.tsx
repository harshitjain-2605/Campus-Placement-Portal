import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Settings,
  Shield,
  Save,
  RotateCcw,
  CheckCircle2,
  Building2,
  Mail,
  Phone,
  Sliders,
  Award,
  AlertCircle
} from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const { addToast } = useApp();

  const [dreamCgpa, setDreamCgpa] = useState('7.5');
  const [superDreamCgpa, setSuperDreamCgpa] = useState('8.5');
  const [superDreamCtc, setSuperDreamCtc] = useState('18');
  const [oneOfferRule, setOneOfferRule] = useState(true);
  const [allowDreamUpgrade, setAllowDreamUpgrade] = useState(true);
  const [allowSuperDreamUpgrade, setAllowSuperDreamUpgrade] = useState(true);
  const [strictZeroBacklog, setStrictZeroBacklog] = useState(true);

  // Directorate Contact info
  const [deanName, setDeanName] = useState('Dr. Priya Sharma');
  const [placementEmail, setPlacementEmail] = useState('director.placements@apexuniversity.edu');
  const [helpline, setHelpline] = useState('+91 11 2659 1000');
  const [officeLocation, setOfficeLocation] = useState('Block 3, Directorate of Career Advancement, Apex University');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Institutional Policy Updated', 'Directorate rules and compensation thresholds synchronized.', 'success');
  };

  const handleResetData = () => {
    if (window.confirm('Reset all demo state to fresh mock data defaults?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-brand-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
            Directorate Policy &amp; System Configuration
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Govern institutional placement guidelines, compensation tiering, and one-student-one-offer enforcement.
          </p>
        </div>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Tiering and Thresholds */}
        <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-subtle space-y-5">
          <div className="border-b border-brand-border pb-3 flex items-center gap-2">
            <Sliders className="w-5 h-5 text-brand-emerald" />
            <h2 className="text-base font-extrabold text-brand-dark">Compensation Tiers &amp; CGPA Cutoffs</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-bold text-brand-dark mb-1">Dream Tier Cutoff (CGPA)</label>
              <input
                type="number"
                step="0.1"
                min="6.0"
                max="10.0"
                value={dreamCgpa}
                onChange={(e) => setDreamCgpa(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl font-medium focus:bg-white"
              />
              <span className="text-[10px] text-brand-muted mt-0.5 block">For CTC between 10–18 LPA</span>
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-1">Super Dream Cutoff (CGPA)</label>
              <input
                type="number"
                step="0.1"
                min="6.0"
                max="10.0"
                value={superDreamCgpa}
                onChange={(e) => setSuperDreamCgpa(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl font-medium focus:bg-white"
              />
              <span className="text-[10px] text-brand-muted mt-0.5 block">For CTC &ge; 18 LPA</span>
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-1">Super Dream CTC Floor (LPA)</label>
              <input
                type="number"
                value={superDreamCtc}
                onChange={(e) => setSuperDreamCtc(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl font-medium focus:bg-white"
              />
              <span className="text-[10px] text-brand-muted mt-0.5 block">Minimum package in ₹ LPA</span>
            </div>
          </div>
        </div>

        {/* Institutional Placement Code Rules */}
        <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-subtle space-y-5">
          <div className="border-b border-brand-border pb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-brand-emerald" />
            <h2 className="text-base font-extrabold text-brand-dark">Placement Code of Conduct &amp; Upgrade Rules</h2>
          </div>

          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-brand-ivory border border-brand-border">
              <div>
                <strong className="text-brand-dark block text-xs">One-Student-One-Offer Standard Policy</strong>
                <p className="text-brand-muted text-[11px] mt-0.5">
                  Students with an active job offer cannot participate in subsequent Standard drives.
                </p>
              </div>
              <input
                type="checkbox"
                checked={oneOfferRule}
                onChange={(e) => setOneOfferRule(e.target.checked)}
                className="w-4 h-4 text-brand-dark rounded accent-brand-dark"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-brand-ivory border border-brand-border">
              <div>
                <strong className="text-brand-dark block text-xs">Dream Upgrade Exemption</strong>
                <p className="text-brand-muted text-[11px] mt-0.5">
                  Allow candidates holding a Standard tier offer to attempt up to 2 Dream Tier drives.
                </p>
              </div>
              <input
                type="checkbox"
                checked={allowDreamUpgrade}
                onChange={(e) => setAllowDreamUpgrade(e.target.checked)}
                className="w-4 h-4 text-brand-dark rounded accent-brand-dark"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-brand-ivory border border-brand-border">
              <div>
                <strong className="text-brand-dark block text-xs">Super Dream Universal Exemption</strong>
                <p className="text-brand-muted text-[11px] mt-0.5">
                  Permit any eligible candidate with &gt; 8.5 CGPA to sit for Super Dream marquee recruiters.
                </p>
              </div>
              <input
                type="checkbox"
                checked={allowSuperDreamUpgrade}
                onChange={(e) => setAllowSuperDreamUpgrade(e.target.checked)}
                className="w-4 h-4 text-brand-dark rounded accent-brand-dark"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-brand-ivory border border-brand-border">
              <div>
                <strong className="text-brand-dark block text-xs">Strict Zero Active Backlog Enforcement</strong>
                <p className="text-brand-muted text-[11px] mt-0.5">
                  Automatically disqualify candidates with uncleared backlogs from registering for tier 1 drives.
                </p>
              </div>
              <input
                type="checkbox"
                checked={strictZeroBacklog}
                onChange={(e) => setStrictZeroBacklog(e.target.checked)}
                className="w-4 h-4 text-brand-dark rounded accent-brand-dark"
              />
            </div>
          </div>
        </div>

        {/* Directorate Contact Coordinates */}
        <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-subtle space-y-5">
          <div className="border-b border-brand-border pb-3 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-brand-emerald" />
            <h2 className="text-base font-extrabold text-brand-dark">Placement Directorate Coordinates</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-brand-dark mb-1">Dean / Head of Placements</label>
              <input
                type="text"
                value={deanName}
                onChange={(e) => setDeanName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl font-medium focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-1">Official Directorate Email</label>
              <input
                type="email"
                value={placementEmail}
                onChange={(e) => setPlacementEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl font-medium focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-1">Direct Helpline / Desk Phone</label>
              <input
                type="text"
                value={helpline}
                onChange={(e) => setHelpline(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl font-medium focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-1">Directorate Office Location</label>
              <input
                type="text"
                value={officeLocation}
                onChange={(e) => setOfficeLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl font-medium focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleResetData}
            className="px-4 py-2.5 rounded-xl border border-red-200 bg-red-50 text-xs font-bold text-red-700 hover:bg-red-100 transition-all flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo Local Storage</span>
          </button>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-brand-emerald hover:bg-emerald-400 text-brand-dark font-black text-xs shadow-md transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Placement Policy</span>
          </button>
        </div>
      </form>
    </div>
  );
};
