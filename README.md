# Career Connect — Campus Career & Placement Management System
> **Tagline:** *Your journey from campus to career.*  
> **Development Milestone:** Sprint 1 — Complete Website UI/UX Frontend Prototype  
> **Tech Stack:** React 18, TypeScript, Tailwind CSS, Lucide React, Vite

---

## 🚀 Overview

**Career Connect** is a centralized university campus recruitment platform designed for modern academic institutions. It bridges the gap between graduating students, campus placement directorates, and premier corporate recruiters by replacing disjointed spreadsheets and fragmented chat groups with an automated, transparent, and data-driven ecosystem.

This repository contains the **complete Sprint 1 UI/UX prototype**, crafted to deliver a production-grade experience with realistic demo datasets, interactive client-side state management, and algorithmic eligibility checking without requiring backend or database persistence.

---

## 🎨 Visual Identity & Design System

The visual design is inspired by high-polish modern interfaces (Linear, Stripe Dashboard, Notion, and Vercel) while maintaining university institutional gravitas:

- **Primary Navy:** `#142B4A`
- **Deep Navy:** `#0B1830`
- **Accent Blue:** `#3B82F6`
- **Soft Blue:** `#EAF2FF`
- **Canvas Background:** `#F6F8FC`
- **Surface / Cards:** `#FFFFFF`
- **Primary Text:** `#172033`
- **Secondary Text:** `#64748B`
- **Borders:** `#E5EAF1`
- **Success:** `#16A34A`
- **Warning:** `#F59E0B`
- **Danger:** `#DC4C4C`
- **Typography:** Inter sans-serif with consistent 12–16px border radiuses, subtle elevation shadows, and Lucide icons.

---

## 🧭 Website Structure & Page Routing

The application supports seamless browser navigation and hash routing (`/#/<route>`):

### A. Public Product Website
1. **Landing Page (`/`):**
   - **Sticky Top Bar:** Universal prototype disclaimer and instant persona switcher (Public Visitor, Student Rohan, Admin Dr. Priya).
   - **Sticky Navbar:** Logo wordmark, Home, Features, About, Login, and Get Started CTA with backdrop blur.
   - **Hero Section:** Eyebrow badge, high-impact headline, CTA buttons, key highlights, and an interactive product dashboard mockup with live candidate metrics.
   - **Trust & Statistics Strip:** 138+ Companies Participating, 1,420 Student Profiles Organized, ₹12.4 LPA Average Package, 1,084 Milestones (72.6% placed).
   - **Problem Section (The Campus Reality):** 4 problem cards (Scattered Information, Eligibility Confusion, Difficult Tracking, Missed Deadlines).
   - **Solution Section (The Unified Solution):** 4 pillars (Discover Opportunities, Understand Eligibility, Manage Profile, Track Journey).
   - **Interactive Product Showcase:** Live togglable student vs administrator dashboard preview.
   - **How It Works:** 4-step horizontal process walkthrough.
   - **Features Showcase:** 6 core module cards (Personalized Dashboard, Career Profile, Opportunity Discovery, Eligibility Insights, Application Tracking, Placement Analytics).
   - **Student & Administrator Comparison:** Two-column visual contrast highlighting benefits for both stakeholders.
   - **Call to Action (CTA):** "Your next opportunity starts here."
   - **Footer:** Brand mission, platform links, demo portal shortcuts, academic project metadata, and prototype disclaimer.

2. **About Page (`/about`):**
   - Hero: *"Bridging talent and opportunity."*
   - Our Mission & Vision statements.
   - The Problem We Solve (spreadsheet bottlenecks, information asymmetry).
   - Our Approach (Student-First, Transparent, Organized, Data-Driven, Accessible).
   - Academic Engineering Specifications panel with Sprint 1 vs Sprint 2 roadmaps.

3. **Features Overview Page (`/features`):**
   - Detailed breakdown of all **10 Platform Modules** across *Student Experience*, *Placement Administration*, and *Intelligence & Alerts*.
   - Each feature includes an icon, description, live mini UI card preview, status tag, and a 1-click demo launcher button.

4. **Sign In Portal (`/login`):**
   - Role selector toggle (Student vs Placement Officer).
   - Form inputs with demo validation and feedback.
   - **1-Click Quick Demo Sign-In Buttons:**
     - Student: *Rohan Sharma (CSE Final Year, 8.84 CGPA)*
     - Placement Dean: *Dr. Priya Mehta (Director of Placements)*
   - Prototype disclosure notice.

5. **Registration Wizard (`/register`):**
   - Multi-step interactive profile registration simulator for students and placement staff.
   - Instantly generates an active in-memory session.

---

### B. Student Portal
- **Dashboard (`/student/dashboard`):** Welcome greeting, profile readiness meter (94%), verified CGPA badge, upcoming technical interviews and online challenge links, and top recommended job drives.
- **Opportunity Discovery (`/student/opportunities`):** Live search, role type filters (Full-Time, Internship, PPO), CTC tier filters (Super Dream, Dream, Standard), bookmarking, and an **"Eligible Only"** filter.
- **Job Details & Eligibility Modal:** Granular rule evaluation against student criteria (CGPA, Branch, Backlogs, Batch, 10th/12th marks) with 1-click local application registration.
- **Eligibility Insights & Simulator (`/student/eligibility`):** Rule engine where students can select any company drive or simulate hypothetical scenarios (sliders for CGPA, backlog counts, branch changes) to preview future eligibility.
- **Application Pipeline (`/student/applications`):** Stage-by-stage Kanban/list view tracking applications across Applied, Screening, Online Assessment, Interview, and Offer stages.
- **Career Profile & Resume Bank (`/student/profile`):** Verified academic records, technical skills manager, highlighted projects portfolio, industry certifications, and PDF resume viewer.
- **Placement Notifications (`/student/notifications`):** Real-time alerts for coding test windows, interview schedules, and university bulletins.

---

### C. Placement Administrator Portal
- **Command Center (`/admin/dashboard`):** Executive KPI metrics (Placed %, Average Package, Total Offers, Active Drives), active recruitment drives table, compensation tier distribution, and rapid report export shortcuts.
- **Corporate Recruiters Directory (`/admin/companies`):** Directory of 138 partner companies with hiring history, tier classification, and recruiter POC contact details. Includes an **"Onboard New Partner"** modal.
- **Job Drives Management (`/admin/jobs`):** Manage published campus drives with a **"Publish Job Drive"** modal featuring an algorithmic criteria builder (CGPA cutoffs, allowed branches, backlog limits, dates).
- **Student Roster Directory (`/admin/students`):** Searchable, filterable student manifest with academic credentials, accepted offer packages, and simulated Excel/CSV export.
- **Placement Analytics (`/admin/analytics`):** Department-wise placement percentages, salary tier histograms, and industry sector breakdown (Product, Fintech, Consulting, Core Engineering).

---

## 🛠️ Local Development & Running

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Installation & Execution
```bash
# Navigate to the project directory
cd /Users/harshitjain/.gemini/antigravity/scratch/career-connect

# Install dependencies (already installed in scratch)
npm install

# Start development server
npm run dev

# Or build for production
npm run build
npm run preview
```

The application runs at **`http://localhost:5173/`**.

---

## 👥 Demo Personas

Use the top persistent banner to switch roles instantly at any point during testing:
1. **Public Visitor:** General public experience (`/`, `/about`, `/features`, `/login`, `/register`).
2. **Student Candidate:** Rohan Sharma (B.Tech CSE, 8.84 CGPA, 0 backlogs, Class of 2026).
3. **Placement Dean:** Dr. Priya Mehta (Head of University Placements).

---

## 📝 Sprint 1 Scope Compliance Note
*This repository represents a pure frontend UI/UX prototype created for a college Software Engineering course milestone. All candidate records, compensation packages, and drive timelines are simulated in client memory. Any action that would write to a database displays an explicit prototype toast notification.*
