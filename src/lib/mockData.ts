import type {
  Announcement,
  Certificate,
  Course,
  Enrollment,
  LearningPath,
  User,
} from "./types";

export const currentUser: User = {
  id: "u_001",
  firstName: "Alex",
  lastName: "Reyes",
  email: "alex.reyes@acme.com",
  role: "EMPLOYEE",
  department: "Information Technology",
  jobTitle: "Service Desk Analyst",
  avatarUrl: "",
};

export const adminUser: User = {
  id: "u_admin",
  firstName: "Jordan",
  lastName: "Patel",
  email: "jordan.patel@acme.com",
  role: "LD_ADMIN",
  department: "People & Culture",
  jobTitle: "L&D Lead",
};

export const courses: Course[] = [
  {
    id: "c_cyber_aware",
    slug: "cybersecurity-awareness-2025",
    title: "Cybersecurity Awareness 2025",
    summary:
      "Recognize phishing, social engineering, and modern threats. Required annual training.",
    category: "Cybersecurity",
    thumbnail:
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=900&q=60",
    durationMinutes: 45,
    isMandatory: true,
    isCompliance: true,
    rating: 4.8,
    enrolled: 312,
    tags: ["compliance", "security", "annual"],
    author: "Security Team",
    modules: [
      {
        id: "m1",
        title: "The Modern Threat Landscape",
        lessons: [
          { id: "l1", title: "Why this training matters", type: "VIDEO", durationSeconds: 240, preventSkip: true },
          { id: "l2", title: "Anatomy of a phishing attack", type: "VIDEO", durationSeconds: 420, preventSkip: true },
          { id: "l3", title: "Knowledge check", type: "QUIZ", durationSeconds: 300 },
        ],
      },
      {
        id: "m2",
        title: "Practical Defenses",
        lessons: [
          { id: "l4", title: "Strong passwords & MFA", type: "VIDEO", durationSeconds: 360 },
          { id: "l5", title: "Acceptable Use Policy", type: "DOCUMENT", durationSeconds: 600 },
          { id: "l6", title: "Final assessment", type: "QUIZ", durationSeconds: 900 },
        ],
      },
    ],
  },
  {
    id: "c_data_privacy",
    slug: "data-privacy-essentials",
    title: "Data Privacy Essentials",
    summary: "GDPR, CCPA, and your responsibilities when handling personal data.",
    category: "Compliance",
    thumbnail:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=60",
    durationMinutes: 30,
    isMandatory: true,
    isCompliance: true,
    rating: 4.6,
    enrolled: 287,
    tags: ["gdpr", "compliance"],
    author: "Legal & Privacy",
    modules: [
      {
        id: "m1",
        title: "Foundations",
        lessons: [
          { id: "l1", title: "What is personal data?", type: "VIDEO", durationSeconds: 300 },
          { id: "l2", title: "Lawful bases for processing", type: "DOCUMENT", durationSeconds: 480 },
          { id: "l3", title: "Knowledge check", type: "QUIZ", durationSeconds: 600 },
        ],
      },
    ],
  },
  {
    id: "c_it_onboarding",
    slug: "it-onboarding",
    title: "IT Onboarding Path",
    summary: "Tools, accounts, ticketing, and how IT works at Acme.",
    category: "Onboarding",
    thumbnail:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=60",
    durationMinutes: 90,
    isMandatory: false,
    isCompliance: false,
    rating: 4.7,
    enrolled: 58,
    tags: ["onboarding", "it"],
    author: "IT Operations",
    modules: [
      {
        id: "m1",
        title: "Welcome to IT",
        lessons: [
          { id: "l1", title: "Org chart & responsibilities", type: "VIDEO", durationSeconds: 360 },
          { id: "l2", title: "Ticketing 101", type: "VIDEO", durationSeconds: 540 },
        ],
      },
      {
        id: "m2",
        title: "Tools",
        lessons: [
          { id: "l3", title: "Azure AD basics", type: "VIDEO", durationSeconds: 720 },
          { id: "l4", title: "Endpoint management", type: "SLIDES", durationSeconds: 600 },
          { id: "l5", title: "Final quiz", type: "QUIZ", durationSeconds: 600 },
        ],
      },
    ],
  },
  {
    id: "c_mgr_dev",
    slug: "manager-development",
    title: "Manager Development Track",
    summary: "Coaching conversations, feedback, and running effective 1:1s.",
    category: "Leadership",
    thumbnail:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=60",
    durationMinutes: 180,
    isMandatory: false,
    isCompliance: false,
    rating: 4.9,
    enrolled: 41,
    tags: ["leadership", "soft-skills"],
    author: "People & Culture",
    modules: [
      {
        id: "m1",
        title: "Coaching",
        lessons: [
          { id: "l1", title: "The GROW model", type: "VIDEO", durationSeconds: 600 },
          { id: "l2", title: "Practice scenarios", type: "EMBED", durationSeconds: 900 },
        ],
      },
    ],
  },
  {
    id: "c_iso27001",
    slug: "iso-27001-awareness",
    title: "ISO 27001 Awareness",
    summary: "Information security management essentials for everyone.",
    category: "Compliance",
    thumbnail:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=60",
    durationMinutes: 25,
    isMandatory: true,
    isCompliance: true,
    rating: 4.4,
    enrolled: 305,
    tags: ["iso", "compliance"],
    author: "Security Team",
    modules: [
      {
        id: "m1",
        title: "ISMS overview",
        lessons: [
          { id: "l1", title: "Why ISO 27001?", type: "VIDEO", durationSeconds: 360 },
          { id: "l2", title: "Knowledge check", type: "QUIZ", durationSeconds: 600 },
        ],
      },
    ],
  },
  {
    id: "c_helpdesk",
    slug: "helpdesk-fundamentals",
    title: "Helpdesk Fundamentals",
    summary: "Triage, communication, and SLA management for service desk teams.",
    category: "IT",
    thumbnail:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=60",
    durationMinutes: 120,
    isMandatory: false,
    isCompliance: false,
    rating: 4.5,
    enrolled: 24,
    tags: ["it", "support"],
    author: "IT Operations",
    modules: [
      {
        id: "m1",
        title: "Foundations",
        lessons: [
          { id: "l1", title: "Service desk principles", type: "VIDEO", durationSeconds: 720 },
          { id: "l2", title: "SLA & ticket lifecycle", type: "DOCUMENT", durationSeconds: 540 },
        ],
      },
    ],
  },
];

export const enrollments: Enrollment[] = [
  { id: "e1", courseId: "c_cyber_aware", status: "IN_PROGRESS", progress: 62, dueDate: daysFromNow(5) },
  { id: "e2", courseId: "c_data_privacy", status: "ASSIGNED", progress: 0, dueDate: daysFromNow(14) },
  { id: "e3", courseId: "c_it_onboarding", status: "COMPLETED", progress: 100 },
  { id: "e4", courseId: "c_iso27001", status: "ASSIGNED", progress: 0, dueDate: daysFromNow(-2) },
  { id: "e5", courseId: "c_helpdesk", status: "IN_PROGRESS", progress: 28 },
];

export const certificates: Certificate[] = [
  {
    id: "cert1",
    serial: "ACME-CERT-2025-00184",
    courseTitle: "IT Onboarding Path",
    issuedAt: daysFromNow(-30),
    expiresAt: daysFromNow(335),
  },
  {
    id: "cert2",
    serial: "ACME-CERT-2024-00921",
    courseTitle: "Cybersecurity Awareness 2024",
    issuedAt: daysFromNow(-260),
    expiresAt: daysFromNow(105),
  },
];

export const learningPaths: LearningPath[] = [
  {
    id: "lp_it_new_hire",
    title: "IT New Hire Path",
    audience: "Information Technology",
    description: "Everything a new IT hire needs in their first 30 days.",
    courseIds: ["c_it_onboarding", "c_helpdesk", "c_cyber_aware", "c_iso27001"],
    progress: 38,
  },
  {
    id: "lp_manager",
    title: "Manager Development",
    audience: "People Managers",
    description: "Become a more effective leader, coach, and communicator.",
    courseIds: ["c_mgr_dev"],
    progress: 0,
  },
  {
    id: "lp_compliance",
    title: "Annual Compliance",
    audience: "All Employees",
    description: "Mandatory annual compliance and security training.",
    courseIds: ["c_cyber_aware", "c_data_privacy", "c_iso27001"],
    progress: 50,
  },
];

export const announcements: Announcement[] = [
  {
    id: "a1",
    title: "Q2 Cybersecurity training is live",
    body: "All employees must complete the 2025 Cybersecurity Awareness course by month end.",
    postedAt: daysFromNow(-2),
  },
  {
    id: "a2",
    title: "New Manager Development cohort opening",
    body: "Apply by Friday — limited seats for the next cohort starting in two weeks.",
    postedAt: daysFromNow(-7),
  },
];

// ----- Admin analytics mock -----

export const adminStats = {
  totalUsers: 1284,
  activeUsers: 1191,
  coursesPublished: 87,
  completionsThisMonth: 612,
  complianceRate: 92,
  overdueAssignments: 47,
};

export const completionByMonth = [
  { month: "Nov", completions: 412 },
  { month: "Dec", completions: 478 },
  { month: "Jan", completions: 521 },
  { month: "Feb", completions: 488 },
  { month: "Mar", completions: 565 },
  { month: "Apr", completions: 612 },
];

export const departmentMetrics = [
  { dept: "Engineering",   completion: 94, overdue: 4 },
  { dept: "IT",            completion: 96, overdue: 2 },
  { dept: "Sales",         completion: 81, overdue: 18 },
  { dept: "Marketing",     completion: 88, overdue: 7 },
  { dept: "People & Culture", completion: 99, overdue: 0 },
  { dept: "Finance",       completion: 90, overdue: 6 },
  { dept: "Operations",    completion: 86, overdue: 10 },
];

export const topLearners = [
  { name: "Maya Chen",    dept: "Engineering", hours: 41, badges: 12 },
  { name: "Diego Alvarez",dept: "Sales",       hours: 38, badges: 9  },
  { name: "Priya Shah",   dept: "Marketing",   hours: 36, badges: 11 },
  { name: "Sam O'Connor", dept: "IT",          hours: 33, badges: 10 },
  { name: "Lina Park",    dept: "Finance",     hours: 31, badges: 7  },
];

export const quizPerformance = [
  { course: "Cybersecurity Awareness", avg: 88, passRate: 94 },
  { course: "Data Privacy Essentials", avg: 82, passRate: 89 },
  { course: "ISO 27001 Awareness",     avg: 79, passRate: 86 },
  { course: "IT Onboarding",           avg: 91, passRate: 97 },
];

// ----- helpers -----

function daysFromNow(d: number) {
  const date = new Date();
  date.setDate(date.getDate() + d);
  return date.toISOString();
}

export function getCourse(id: string) {
  return courses.find((c) => c.id === id || c.slug === id);
}

export function getEnrollment(courseId: string) {
  return enrollments.find((e) => e.courseId === courseId);
}
