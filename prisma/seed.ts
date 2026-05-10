import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Lumen LMS…");

  // Departments
  const ld   = await upsertDept("People & Culture", "PC");
  const it   = await upsertDept("Information Technology", "IT");
  const eng  = await upsertDept("Engineering", "ENG");
  const sec  = await upsertDept("Security", "SEC");
  const sales= await upsertDept("Sales", "SAL");

  // Users
  const passwordHash = await bcrypt.hash("Welcome1!", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@acme.com" },
    update: {},
    create: {
      email: "admin@acme.com",
      passwordHash,
      firstName: "Jordan",
      lastName: "Patel",
      role: "LD_ADMIN",
      jobTitle: "L&D Lead",
      departmentId: ld.id,
    },
  });

  await prisma.user.upsert({
    where: { email: "alex.reyes@acme.com" },
    update: {},
    create: {
      email: "alex.reyes@acme.com",
      passwordHash,
      firstName: "Alex",
      lastName: "Reyes",
      role: "EMPLOYEE",
      jobTitle: "Service Desk Analyst",
      departmentId: it.id,
    },
  });

  // Categories
  const cyber = await prisma.category.upsert({
    where: { slug: "cybersecurity" },
    update: {},
    create: { name: "Cybersecurity", slug: "cybersecurity" },
  });
  await prisma.category.upsert({
    where: { slug: "compliance" },
    update: {},
    create: { name: "Compliance", slug: "compliance" },
  });
  await prisma.category.upsert({
    where: { slug: "onboarding" },
    update: {},
    create: { name: "Onboarding", slug: "onboarding" },
  });
  await prisma.category.upsert({
    where: { slug: "leadership" },
    update: {},
    create: { name: "Leadership", slug: "leadership" },
  });

  // Sample course
  const course = await prisma.course.upsert({
    where: { slug: "cybersecurity-awareness-2025" },
    update: {},
    create: {
      title: "Cybersecurity Awareness 2025",
      slug: "cybersecurity-awareness-2025",
      summary: "Required annual training. Phishing, MFA, social engineering, AUP.",
      description: "Recognize phishing, social engineering, and modern threats.",
      categoryId: cyber.id,
      authorId: admin.id,
      status: "PUBLISHED",
      visibility: "PUBLIC",
      isMandatory: true,
      isCompliance: true,
      durationMinutes: 45,
      passingScore: 80,
      certificateOnPass: true,
      expiresAfterDays: 365,
      publishedAt: new Date(),
    },
  });

  const m1 = await prisma.module.create({
    data: { courseId: course.id, title: "The Modern Threat Landscape", position: 1 },
  });
  await prisma.lesson.createMany({
    data: [
      { moduleId: m1.id, title: "Why this training matters", type: "VIDEO", position: 1, durationSeconds: 240, preventSkip: true },
      { moduleId: m1.id, title: "Anatomy of a phishing attack", type: "VIDEO", position: 2, durationSeconds: 420, preventSkip: true },
    ],
  });

  // Badges
  await prisma.badge.createMany({
    data: [
      { code: "fast_learner", name: "Fast Learner", points: 50 },
      { code: "compliance_pro", name: "Compliance Pro", points: 100 },
      { code: "security_sentinel", name: "Security Sentinel", points: 150 },
    ],
    skipDuplicates: true,
  });

  console.log("Seed complete.");
}

async function upsertDept(name: string, code: string) {
  return prisma.department.upsert({
    where: { name },
    update: {},
    create: { name, code },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
