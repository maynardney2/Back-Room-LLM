export type Role =
  | "SUPER_ADMIN"
  | "HR_ADMIN"
  | "LD_ADMIN"
  | "IT_ADMIN"
  | "MANAGER"
  | "TRAINER"
  | "EMPLOYEE";

export type EnrollmentStatus =
  | "ASSIGNED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "EXPIRED"
  | "WAIVED";

export type LessonType = "VIDEO" | "DOCUMENT" | "SLIDES" | "EMBED" | "QUIZ" | "SCORM";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  department: string;
  jobTitle: string;
  avatarUrl?: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  thumbnail: string;
  durationMinutes: number;
  isMandatory: boolean;
  isCompliance: boolean;
  rating: number;
  enrolled: number;
  modules: Module[];
  tags: string[];
  author: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  type: LessonType;
  durationSeconds: number;
  preventSkip?: boolean;
  contentUrl?: string;
}

export interface Enrollment {
  id: string;
  courseId: string;
  status: EnrollmentStatus;
  progress: number;
  dueDate?: string;
}

export interface Certificate {
  id: string;
  serial: string;
  courseTitle: string;
  issuedAt: string;
  expiresAt?: string;
}

export interface LearningPath {
  id: string;
  title: string;
  audience: string;
  description: string;
  courseIds: string[];
  progress: number;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  postedAt: string;
}
