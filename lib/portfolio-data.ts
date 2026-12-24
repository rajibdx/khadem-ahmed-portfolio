import type { Achievement, Competency, Education, Experience, Membership, Profile, Training, Client } from "./types";

export const profile: Profile = {
  id: 1,
  name: "Khadem Ahmed",
  title: "Joint Director & Head of Risk Management Services",
  tagline: "Senior risk, audit & compliance leader with 15+ years across microfinance, banking, financial services and development organizations.",
  summary: "Senior risk, audit, and compliance leader with 15+ years of experience across microfinance, banking, financial services, and development organizations. Proven expertise in enterprise risk management, internal audit transformation, governance, regulatory compliance, and large-scale team leadership.",
  email: "khadem.ahmed@gmail.com",
  phone: "+88 1718-369284",
  linkedin: "https://www.linkedin.com/in/khadem-ahmed/",
  photo_url: null,
  cv_pdf_url: "/Khadem-Ahmed-CV.pdf",
};

export const achievements: Achievement[] = [
  { id: 1, title: "Risk Management Framework", description: "Developed and deployed the enterprise Risk Management Framework for Shakti Foundation.", metric: "Enterprise-wide", icon: "shield", sort_order: 1 },
  { id: 2, title: "IIA-Aligned Audit Restructuring", description: "Restructured ICLD and audit processes in line with IIA standards.", metric: "IIA standards", icon: "check", sort_order: 2 },
  { id: 3, title: "Employee Safeguarding Structure", description: "Designed the organization-wide Employee Safeguarding Structure.", metric: "Org-wide", icon: "users", sort_order: 3 },
  { id: 4, title: "AUDIT PERFORMANCE RATING", description: "Built a BRAC-wide system for evaluating audit and compliance outcomes.", metric: "APR model", icon: "chart", sort_order: 4 },
  { id: 5, title: "Large-Scale Team Leadership", description: "Leading teams across microfinance, finance operations, treasury and support functions.", metric: "4,500+", icon: "users", sort_order: 5 },
  { id: 6, title: "CPD Program Introduction", description: "Introduced continuing professional development programs for finance and ICLD staff.", metric: "Multi-dept", icon: "graduation", sort_order: 6 },
];

export const experiences: Experience[] = [
  { id: 1, company: "Shakti Foundation", role: "Joint Director & Head of Risk Management Services, Microfinance Program", start_date: "Jul 2024", end_date: null, is_current: true, sort_order: 1, bullets: ["Managing a team of more than 4,500 people under the Microfinance Program", "Managing finance field operations, digital financial services, operations, staff management, product development, branch review and business insights teams", "Overseeing treasury and fund management", "Developed and deployed an enterprise Risk Management Framework", "Introduced policy review and CPD services"] },
  { id: 2, company: "Shakti Foundation", role: "Joint Director & Head of Finance Field Operations; Head of New Business & Product Development", start_date: "Oct 2023", end_date: "Jul 2024", is_current: false, sort_order: 2, bullets: ["Led finance field operations across programs", "Managed a team of 617 staff", "Strengthened financial controls and field-level performance management"] },
  { id: 3, company: "Shakti Foundation", role: "Deputy Director & Deputy Head of Internal Control and Legal Department", start_date: "Nov 2020", end_date: "Dec 2022", is_current: false, sort_order: 3, bullets: ["Designed the organization-wide Employee Safeguarding Structure", "Expanded audit coverage to all programs and field support services", "Restructured ICLD and audit processes in line with IIA standards", "Introduced executive management reporting and the IPC platform"] },
  { id: 4, company: "BRAC", role: "Senior Manager & Member – Internal Audit and Compliance Strategies Committee", start_date: "Jul 2016", end_date: "Nov 2020", is_current: false, sort_order: 4, bullets: ["Led microfinance field audit and central compliance services", "Prepared the Internal Audit Department budget and obtained Board approval", "Developed the AUDIT PERFORMANCE RATING model", "Designed executive and Board reporting structures"] },
  { id: 5, company: "IDLC Finance Limited", role: "Assistant Manager, Internal Control & Compliance", start_date: "Apr 2015", end_date: "Jul 2016", is_current: false, sort_order: 5, bullets: ["Audited money market and capital market operations across the group", "Detected control gaps and irregularities", "Served as Compliance Officer for IDLC Investments and IDLC Asset Management"] },
  { id: 6, company: "IDLC Finance Limited", role: "Senior Executive Officer, Internal Control & Compliance", start_date: "Jul 2013", end_date: "Mar 2015", is_current: false, sort_order: 6, bullets: ["Conducted audit, investigation and compliance reviews", "Managed BSEC compliance responsibilities for group entities"] },
  { id: 7, company: "Hoda Vasi Chowdhury & Co.", role: "CA Articleship and Assurance Roles", start_date: "Jun 2009", end_date: "Jun 2013", is_current: false, sort_order: 7, bullets: ["Completed a three-year CA Articleship with Deloitte's Bangladesh correspondent firm", "Delivered statutory audits, group reporting, valuation and financial due diligence", "Assisted with tax proceedings and audit engagements"] },
];

export const competencies: Competency[] = [
  { id: 1, title: "Enterprise Risk Management & Governance", description: "Board-level ERM frameworks, risk appetite and governance structures.", icon: "shield", sort_order: 1 },
  { id: 2, title: "Internal Audit & Compliance", description: "Audit charters, manuals, programs and IIA-standard transformation.", icon: "check", sort_order: 2 },
  { id: 3, title: "Fraud Risk, AML & Regulatory Compliance", description: "Fraud risk modeling, AML/CFT and regulatory compliance frameworks.", icon: "alert", sort_order: 3 },
  { id: 4, title: "Microfinance Operations & Treasury", description: "Field operations, fund management and reconciliation design.", icon: "bank", sort_order: 4 },
  { id: 5, title: "Executive & Board Reporting", description: "Real-time executive reporting, Board papers and risk dashboards.", icon: "presentation", sort_order: 5 },
  { id: 6, title: "Policy Design & Process Reengineering", description: "Policy review, process redesign and control modernization.", icon: "settings", sort_order: 6 },
  { id: 7, title: "Team Leadership & Capacity Building", description: "Large-team leadership, succession planning and CPD programs.", icon: "users", sort_order: 7 },
];

export const education: Education[] = [
  { id: 1, institution: "Institute of Business Administration, University of Dhaka", degree: "Executive MBA", field: "Business Administration", start_year: "2024", end_year: "2025", cgpa: "3.67 / 4.00", note: null, sort_order: 1 },
  { id: 2, institution: "University of Dhaka", degree: "MBA", field: "Accounting & Information Systems", start_year: "2006", end_year: "2007", cgpa: "3.69 / 4.00", note: "Held in 2009", sort_order: 2 },
  { id: 3, institution: "University of Dhaka", degree: "BBA", field: "Accounting & Information Systems", start_year: "2005", end_year: "2006", cgpa: "3.68 / 4.00", note: "Held in 2008", sort_order: 3 },
];

export const trainings: Training[] = [
  { id: 1, title: "Basic Banking Training", provider: "Bangladesh Bank Training Academy / IDLC", note: "Positioned 1st with 83% score", sort_order: 1 },
  { id: 2, title: "Managing Fraud Risks in Banks & FIs", provider: "FinExcel Limited", note: null, sort_order: 2 },
  { id: 3, title: "AML & Anti-Terrorism Regulations", provider: "BFIU, Bangladesh Bank / IDLC", note: null, sort_order: 3 },
];

export const memberships: Membership[] = [
  { id: 1, body: "Member, Institute of Internal Auditors (IIA)", sort_order: 1 },
];

export const clients: Client[] = [
  { id: 1, name: "Heidelberg Cement Bangladesh Ltd", service_type: "Statutory Audit", sort_order: 1 },
  { id: 2, name: "Grameen Phone", service_type: "Statutory Audit", sort_order: 2 },
  { id: 3, name: "Bangladesh Bank", service_type: "Statutory Audit", sort_order: 3 },
  { id: 4, name: "Sonali Bank Limited", service_type: "Statutory Audit", sort_order: 4 },
  { id: 5, name: "IDLC Investments Limited", service_type: "Statutory Audit", sort_order: 5 },
  { id: 6, name: "Brumers and Partners Asset Management", service_type: "Valuation & Financial Due Diligence", sort_order: 6 },
  { id: 7, name: "North South University", service_type: "Valuation & Financial Due Diligence", sort_order: 7 },
  { id: 8, name: "Keya Cosmetics Limited", service_type: "Investigative Audit", sort_order: 8 },
];
