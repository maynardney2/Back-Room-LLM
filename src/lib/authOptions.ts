import type { NextAuthOptions } from "next-auth";
import AzureADProvider from "next-auth/providers/azure-ad";
import CredentialsProvider from "next-auth/providers/credentials";
import type { Role } from "./types";

// NextAuth options for Lumen LMS.
//
// Wired in `src/app/api/auth/[...nextauth]/route.ts`. In dev the credentials
// provider accepts admin@acme.com / Welcome1! to match the seed. In production
// Entra ID SSO is the primary path.

const ROLE_CLAIM = "https://lumen/roles";

function inferRoleFromClaims(claims: Record<string, unknown>): Role {
  const raw = claims[ROLE_CLAIM] ?? claims["roles"];
  if (Array.isArray(raw)) {
    for (const r of raw) {
      if (typeof r === "string" && r.toUpperCase().replace("-", "_") in PERMS_ROLES) {
        return r.toUpperCase().replace("-", "_") as Role;
      }
    }
  }
  return "EMPLOYEE";
}

const PERMS_ROLES: Record<Role, true> = {
  SUPER_ADMIN: true, HR_ADMIN: true, LD_ADMIN: true, IT_ADMIN: true,
  MANAGER: true, TRAINER: true, EMPLOYEE: true,
};

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
    maxAge: Number(process.env.SESSION_TIMEOUT_MINUTES ?? 30) * 60,
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    ...(process.env.AZURE_AD_CLIENT_ID
      ? [
          AzureADProvider({
            clientId: process.env.AZURE_AD_CLIENT_ID!,
            clientSecret: process.env.AZURE_AD_CLIENT_SECRET!,
            tenantId: process.env.AZURE_AD_TENANT_ID!,
            authorization: { params: { scope: "openid email profile User.Read" } },
          }),
        ]
      : []),
    CredentialsProvider({
      name: "Email + password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(creds) {
        if (!creds?.email || !creds?.password) return null;
        // In dev: accept seed accounts. In production, look up the user in
        // Prisma and bcrypt.compare(password, passwordHash).
        //
        //   const user = await prisma.user.findUnique({ where: { email: creds.email }});
        //   if (!user?.passwordHash) return null;
        //   const ok = await bcrypt.compare(creds.password, user.passwordHash);
        //   if (!ok) return null;
        if (
          process.env.NODE_ENV !== "production" &&
          creds.password === "Welcome1!"
        ) {
          const isAdmin = creds.email === "admin@acme.com";
          return {
            id: isAdmin ? "u_admin" : "u_001",
            email: creds.email,
            name: isAdmin ? "Jordan Patel" : "Alex Reyes",
            role: (isAdmin ? "LD_ADMIN" : "EMPLOYEE") as Role,
          };
        }
        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, profile }) {
      if (user) {
        token.userId = (user as { id: string }).id;
        token.role = (user as { role?: Role }).role ?? "EMPLOYEE";
      }
      if (profile && !token.role) {
        token.role = inferRoleFromClaims(profile as Record<string, unknown>);
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id?: string }).id = token.userId as string;
        (session.user as { role?: Role }).role =
          (token.role as Role) ?? "EMPLOYEE";
      }
      return session;
    },
  },
  events: {
    async signIn({ user }) {
      // Production: prisma.auditLog.create({ data: { action: "user.login", userId: user.id, ... }})
      if (process.env.NODE_ENV === "development") {
        console.info(`[auth] signIn ${user.email}`);
      }
    },
    async signOut({ token }) {
      if (process.env.NODE_ENV === "development") {
        console.info(`[auth] signOut ${token?.email ?? "?"}`);
      }
    },
  },
};
