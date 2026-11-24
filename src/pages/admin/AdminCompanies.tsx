import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Company, JobTier } from '../../types';
import {
  Building2,
  Search,
  Plus,
  Mail,
  Phone,
  Globe,
  ExternalLink,
  Users,
  Briefcase,
  X,
  Sparkles,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export const AdminCompanies: React.FC = () => {
  const { companies, addCompany, navigateTo } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // Modal form states
  const [newCompName, setNewCompName] = useState('');
  const [newCategory, setNewCategory] = useState<'Tech' | 'Finance' | 'Consulting' | 'Core Engineering' | 'Analytics'>('Tech');
  const [newTier, setNewTier] = useState<JobTier>('Dream');
  const [newPocName, setNewPocName] = useState('');
  const [newPocEmail, setNewPocEmail] = useState('');
  const [newLocation, setNewLocation] = useState('Bengaluru');

  const filteredCompanies = companies.filter((c) => {
    if (selectedCategory !== 'all' && (c.category || c.industry) !== selectedCategory) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      if (!c.name.toLowerCase().includes(q) && !c.location.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });

  const handleCreateCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompName.trim()) return;

    addCompany({
      name: newCompName,
      industry: newCategory as any,
      category: newCategory,
      tier: newTier,
      pocName: newPocName || 'Recruiting Lead',
      pocEmail: newPocEmail || 'campus-hr@company.demo',
      location: newLocation,
      description: `${newCompName} is an authorized campus recruitment partner.`
    });

    setNewCompName('');
    setNewPocName('');
    setNewPocEmail('');
    setShowAddModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-brand-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
            Corporate Recruitment Partners
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Maintain authorized enterprise hiring partners, company tiers, and university relationship managers.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-brand-emerald hover:bg-emerald-400 text-brand-dark rounded-xl text-xs font-black shadow-sm transition-all flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Onboard New Partner</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-brand-border shadow-subtle">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by company name or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-brand-ivory border border-brand-border rounded-xl focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-1.5 text-xs bg-brand-ivory border border-brand-border rounded-xl focus:bg-white"
          >
            <option value="all">All Sectors ({companies.length})</option>
            <option value="Tech">Tech</option>
            <option value="Finance">Finance</option>
            <option value="Consulting">Consulting</option>
            <option value="Core Engineering">Core Engineering</option>
            <option value="Analytics">Analytics</option>
          </select>
        </div>
      </div>

      {/* Companies Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompanies.map((comp) => (
          <div
            key={comp.id}
            className="bg-white rounded-3xl border border-brand-border p-6 shadow-subtle hover:shadow-card hover:border-brand-emerald/40 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={comp.logo}
                    alt={comp.name}
                    className="w-12 h-12 rounded-xl object-contain border border-brand-border bg-white p-1"
                  />
                  <div>
                    <h3 className="font-bold text-base text-brand-dark leading-none">{comp.name}</h3>
                    <span className="text-[11px] text-brand-muted mt-1 block">{comp.location}</span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${
                    comp.tier === 'Super Dream'
                      ? 'bg-purple-50 text-purple-800 border-purple-200'
                      : comp.tier === 'Dream'
                      ? 'bg-brand-mint text-brand-dark border-brand-emerald/30'
                      : 'bg-slate-100 text-slate-800 border-slate-200'
                  }`}
                >
                  {comp.tier}
                </span>
              </div>

              <p className="text-xs text-brand-muted line-clamp-2 leading-relaxed mb-4">
                {comp.about || comp.description}
              </p>

              {/* POC Info Box */}
              <div className="p-3 rounded-2xl bg-brand-ivory border border-brand-border text-xs space-y-1.5">
                <span className="text-[10px] font-bold text-brand-muted uppercase tracking-wider block">
                  Campus Recruiting POC
                </span>
                <div className="font-bold text-brand-dark">{comp.pocName}</div>
                <div className="text-[11px] text-brand-muted flex items-center gap-1.5">
                  <Mail className="w-3 h-3 text-brand-emerald" />
                  <span className="truncate">{comp.pocEmail}</span>
                </div>
              </div>
            </div>

            {/* Metrics & Action Footer */}
            <div className="pt-4 mt-4 border-t border-brand-border flex items-center justify-between text-xs font-semibold">
              <span className="text-brand-success font-bold">
                {comp.totalHired} Hired
              </span>
              <button
                onClick={() => navigateTo(`/admin/companies/${comp.id}`)}
                className="px-3 py-1 bg-brand-dark hover:bg-brand-midnight text-white text-xs font-bold rounded-xl flex items-center gap-1 transition-all"
              >
                <span>Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Partner Modal Dialog */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-brand-border space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-brand-border">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-brand-emerald" />
                <h3 className="font-bold text-base text-brand-dark">Onboard New Recruiting Partner</h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCompany} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-brand-dark mb-1">Company Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Atlassian, NVIDIA, Adobe"
                  value={newCompName}
                  onChange={(e) => setNewCompName(e.target.value)}
                  className="w-full px-3 py-2 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-brand-dark mb-1">Industry Sector</label>
                  <select
                    value={newCategory}
                    onChange={(e: any) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-brand-ivory border border-brand-border rounded-xl"
                  >
                    <option value="Tech">Tech</option>
                    <option value="Finance">Finance</option>
                    <option value="Consulting">Consulting</option>
                    <option value="Core Engineering">Core Engineering</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-brand-dark mb-1">Tier Classification</label>
                  <select
                    value={newTier}
                    onChange={(e: any) => setNewTier(e.target.value)}
                    className="w-full px-3 py-2 bg-brand-ivory border border-brand-border rounded-xl"
                  >
                    <option value="Super Dream">Super Dream (&ge; 18 LPA)</option>
                    <option value="Dream">Dream (&ge; 10 LPA)</option>
                    <option value="Standard">Standard Tier</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-brand-dark mb-1">Recruiter POC Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Priya Saxena"
                    value={newPocName}
                    onChange={(e) => setNewPocName(e.target.value)}
                    className="w-full px-3 py-2 bg-brand-ivory border border-brand-border rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-brand-dark mb-1">Recruiter POC Email</label>
                  <input
                    type="email"
                    placeholder="e.g. campus-in@recruiter.com"
                    value={newPocEmail}
                    onChange={(e) => setNewPocEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-brand-ivory border border-brand-border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-brand-dark mb-1">Primary Headquarters / Location</label>
                <input
                  type="text"
                  placeholder="e.g. Bengaluru, Karnataka"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full px-3 py-2 bg-brand-ivory border border-brand-border rounded-xl"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-brand-border">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-brand-border text-brand-muted hover:text-brand-dark rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-emerald hover:bg-emerald-400 text-brand-dark font-black rounded-xl shadow-xs"
                >
                  Confirm &amp; Add Partner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
