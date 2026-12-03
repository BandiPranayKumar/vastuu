import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { Role } from "@/lib/roles";
import { prisma } from "@/lib/prisma";
import { findLocalUserByEmail } from "@/lib/auth-store";

if (!process.env.NEXTAUTH_URL && process.env.RENDER_EXTERNAL_URL) {
  process.env.NEXTAUTH_URL = process.env.RENDER_EXTERNAL_URL;
}

// Pre-seeded demo user profiles for instant role-based testing
export const DEMO_ACCOUNTS = [
  {
    id: "usr-citizen-1",
    email: "user@vastuu.in",
    password: "User@2026",
    name: "Aarav Sharma",
    phone: "+91 98765 43210",
    role: "USER" as Role,
    avatarUrl: null,
    city: "Hyderabad",
    state: "Telangana",
  },
  {
    id: "usr-finder-1",
    email: "finder@vastuu.in",
    password: "Finder@2026",
    name: "Pooja Reddy",
    phone: "+91 98123 45678",
    role: "FINDER" as Role,
    avatarUrl: null,
    city: "Bengaluru",
    state: "Karnataka",
  },
  {
    id: "usr-staff-1",
    email: "staff@findnet.in",
    password: "Staff@2026",
    name: "Vikram Malhotra",
    phone: "+91 94567 89012",
    role: "FINDNET_STAFF" as Role,
    avatarUrl: null,
    city: "Delhi",
    state: "Delhi",
  },
  {
    id: "usr-admin-1",
    email: "admin@findnet.in",
    password: "Admin@2026",
    name: "Capt. Rajesh Iyer",
    phone: "+91 99887 76655",
    role: "FINDNET_ADMIN" as Role,
    avatarUrl: null,
    city: "Mumbai",
    state: "Maharashtra",
  },
  {
    id: "usr-super-1",
    email: "superadmin@vastuu.in",
    password: "Super@2026",
    name: "VASTUU Platform Admin",
    phone: "+91 90000 00001",
    role: "PLATFORM_ADMIN" as Role,
    avatarUrl: null,
    city: "New Delhi",
    state: "Delhi",
  },
];

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET || "vastuu-super-secret-jwt-key-2026-development",
  pages: {
    signIn: "/auth/login",
    error: "/auth/login",
  },
  providers: [
    CredentialsProvider({
      name: "VASTUU Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "you@vastuu.in" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Please enter both email and password.");
        }

        const normalizedEmail = credentials.email.toLowerCase().trim();

        // 1. Check pre-seeded demo accounts (for development and role testing)
        const demoUser = DEMO_ACCOUNTS.find(
          (u) => u.email.toLowerCase() === normalizedEmail
        );
        if (demoUser) {
          if (credentials.password === demoUser.password) {
            return {
              id: demoUser.id,
              email: demoUser.email,
              name: demoUser.name,
              role: demoUser.role,
              phone: demoUser.phone,
              city: demoUser.city,
              state: demoUser.state,
            };
          } else {
            throw new Error("Invalid password for this account.");
          }
        }

        // 2. Check Database via Prisma if DATABASE_URL is configured
        if (process.env.DATABASE_URL) {
          try {
            const dbUser = await prisma.user.findUnique({
              where: { email: normalizedEmail },
              include: { profile: true },
            });

            if (dbUser && dbUser.passwordHash) {
              const passwordValid = await bcrypt.compare(
                credentials.password,
                dbUser.passwordHash
              );

              if (passwordValid) {
                return {
                  id: dbUser.id,
                  email: dbUser.email,
                  name: dbUser.name || "VASTUU Citizen",
                  role: (dbUser.role as Role) || "USER",
                  phone: dbUser.phone || undefined,
                  city: dbUser.profile?.city || undefined,
                  state: dbUser.profile?.state || undefined,
                };
              }
            }
          } catch {
            // Gracefully continue if database connection is pending
          }
        }

        // 3. Check local fallback auth store (accounts registered when DB is offline)
        const localUser = findLocalUserByEmail(normalizedEmail);
        if (localUser && localUser.passwordHash) {
          const passwordValid = await bcrypt.compare(
            credentials.password,
            localUser.passwordHash
          );

          if (passwordValid) {
            return {
              id: localUser.id,
              email: localUser.email,
              name: localUser.name || "VASTUU Citizen",
              role: localUser.role || "USER",
              phone: localUser.phone,
              city: localUser.city,
              state: localUser.state,
            };
          } else {
            throw new Error("Incorrect password for this account. Please check your password and try again.");
          }
        }

        throw new Error("No account found with this email address. Please create an account first or check for typos.");
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as unknown as { role: Role }).role || "USER";
        token.phone = (user as unknown as { phone?: string }).phone;
        token.city = (user as unknown as { city?: string }).city;
        token.state = (user as unknown as { state?: string }).state;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as unknown as { id: string }).id = token.id as string;
        (session.user as unknown as { role: Role }).role = (token.role as Role) || "USER";
        (session.user as unknown as { phone?: string }).phone = token.phone as string | undefined;
        (session.user as unknown as { city?: string }).city = token.city as string | undefined;
        (session.user as unknown as { state?: string }).state = token.state as string | undefined;
      }
      return session;
    },
  },
};
