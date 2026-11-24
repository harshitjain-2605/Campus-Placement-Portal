import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Building2,
  HelpCircle,
  ChevronDown,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { addToast } = useApp();

  const [inquiryType, setInquiryType] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast(
      'Inquiry Submitted (Demo)',
      `Thank you, ${name || 'User'}. Your message has been routed to the University Placement Cell desk.`,
      'success'
    );
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const faqs = [
    {
      q: 'How are Super Dream and Dream tiers categorized?',
      a: 'Super Dream tier encompasses compensation packages of ₹18 LPA and above. Dream tier spans ₹10 to ₹18 LPA, and Standard tier encompasses opportunities below ₹10 LPA.'
    },
    {
      q: 'When does the official 2026 placement cycle commence?',
      a: 'The main university placement season begins in July with Super Dream hiring, followed by Dream tier companies from September through December, and core/service sectors continuing through the spring semester.'
    },
    {
      q: 'Can corporate recruiters conduct hybrid / virtual interview drives?',
      a: 'Yes. Career Connect supports automated online coding assessments, video conference links (Microsoft Teams / Zoom / Google Meet), and scheduled in-person on-campus drive days.'
    },
    {
      q: 'How does the automated eligibility checker resolve active backlogs?',
      a: 'The system queries the university examination controller database. Students with active uncleared backlogs are automatically restricted from drives with a 0-backlog policy, but remain eligible for partners permitting 1 or more standing backlogs.'
    }
  ];

  return (
    <div className="min-h-screen bg-brand-ivory text-brand-text">
      {/* Header */}
      <section className="bg-brand-dark text-white pt-16 pb-20 border-b border-brand-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-emerald/20 text-brand-emerald text-xs font-bold tracking-wider uppercase border border-brand-emerald/30 mb-4">
              <Building2 className="w-3.5 h-3.5" />
              University Directorate
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Contact the <span className="text-brand-emerald">Placement Office.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 mt-5 leading-relaxed">
              Have questions regarding recruitment schedules, corporate onboarding, or eligibility verification? Get in touch with our training & placement coordinators.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left 5 Cols: Contact Information Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-border shadow-subtle space-y-6">
                <h3 className="font-bold text-lg text-brand-dark">Placement Cell Desk</h3>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-mint text-brand-emerald flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-brand-dark block">Campus Address</span>
                      <p className="text-brand-muted mt-0.5">
                        Directorate of Training & Placements<br />
                        Floor 2, Administrative Block, Main University Campus
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-mint text-brand-emerald flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-brand-dark block">Official Correspondence</span>
                      <p className="text-brand-muted mt-0.5">placements@campus.edu</p>
                      <p className="text-brand-muted">corporate-relations@campus.edu</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-mint text-brand-emerald flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-brand-dark block">Helpline Numbers</span>
                      <p className="text-brand-muted mt-0.5">+91 (080) 2854-9000 / Ext 412</p>
                      <p className="text-brand-muted">+91 (080) 2854-9005 (Corporate Direct)</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-mint text-brand-emerald flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-brand-dark block">Office Hours</span>
                      <p className="text-brand-muted mt-0.5">Monday – Friday: 9:00 AM – 5:00 PM IST</p>
                      <p className="text-brand-muted">Saturday: 9:00 AM – 1:00 PM (Active Drive Days)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Placement Dean Info Card */}
              <div className="p-6 rounded-3xl bg-brand-dark text-white border border-brand-midnight shadow-subtle space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-brand-emerald text-brand-dark font-extrabold flex items-center justify-center text-sm">
                    PM
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Dr. Priya Mehta</h4>
                    <p className="text-xs text-brand-emerald">Dean of Training & Placements</p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  "Our mission is to ensure every eligible graduate finds a fulfilling career opportunity aligned with their academic rigor and professional ambition."
                </p>
              </div>
            </div>

            {/* Right 7 Cols: Interactive Contact Form & FAQ */}
            <div className="lg:col-span-7 space-y-8">
              {/* Form Card */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-border shadow-subtle space-y-6">
                <div>
                  <h3 className="font-bold text-lg text-brand-dark">Send a Message</h3>
                  <p className="text-xs text-brand-muted mt-0.5">
                    Select your inquiry category and submit your query directly to placement coordinators.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">I am a...</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: 'Student Candidate', val: 'student' },
                        { label: 'Corporate Recruiter', val: 'recruiter' },
                        { label: 'Alumni / Parent', val: 'other' }
                      ].map((item) => (
                        <button
                          key={item.val}
                          type="button"
                          onClick={() => setInquiryType(item.val)}
                          className={`py-2 px-3 rounded-xl font-bold border transition-all text-center ${
                            inquiryType === item.val
                              ? 'bg-brand-dark text-brand-emerald border-brand-dark shadow-sm'
                              : 'bg-brand-ivory text-slate-600 border-brand-border hover:bg-slate-100'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Aarav Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-emerald"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="you@campus.edu or hr@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-emerald"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Subject</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Query regarding upcoming Microsoft Technical Interview"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-emerald"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Message Details</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Describe your inquiry or request with relevant roll numbers or job drive IDs..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-emerald"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-brand-emerald hover:bg-emerald-400 text-brand-dark font-extrabold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              </div>

              {/* FAQs Accordion */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-border shadow-subtle space-y-4">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-brand-emerald" />
                  <h3 className="font-bold text-base text-brand-dark">Frequently Answered Questions</h3>
                </div>

                <div className="space-y-3 text-xs">
                  {faqs.map((faq, i) => (
                    <div key={i} className="border border-brand-border rounded-2xl overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="w-full p-3.5 text-left font-bold text-brand-dark flex items-center justify-between gap-2 hover:bg-brand-ivory transition-colors"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                      </button>
                      {openFaq === i && (
                        <div className="p-3.5 pt-0 text-slate-600 bg-brand-ivory/50 leading-relaxed border-t border-brand-border">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
