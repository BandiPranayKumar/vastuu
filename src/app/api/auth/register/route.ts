import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { UserRole } from "@prisma/client";
import { Role } from "@/lib/roles";
import { DEMO_ACCOUNTS } from "@/lib/auth";
import { findLocalUserByEmail, saveLocalUser } from "@/lib/auth-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password, phone, role, state, city } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    if (typeof password !== "string" || password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Check pre-seeded demo accounts & local fallback store first
    const existsInDemo = DEMO_ACCOUNTS.some(
      (u) => u.email.toLowerCase() === normalizedEmail
    );
    const existsInLocal = Boolean(findLocalUserByEmail(normalizedEmail));

    // Check if user already exists in database
    let existingUser = null;
    if (process.env.DATABASE_URL) {
      try {
        existingUser = await prisma.user.findUnique({
          where: { email: normalizedEmail },
        });
      } catch {
        // Continue if db connection is not active
      }
    }

    if (existsInDemo || existsInLocal || existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    // Hash password with bcrypt
    const passwordHash = await bcrypt.hash(password, 12);

    let assignedRole: UserRole = UserRole.USER;
    let appRole: Role = "USER";
    if (role === "FINDER") {
      assignedRole = UserRole.USER;
      appRole = "FINDER";
    } else if (role === "FINDNET_STAFF") {
      assignedRole = UserRole.ORG_STAFF;
      appRole = "FINDNET_STAFF";
    }

    // Attempt to persist in Database if DATABASE_URL is configured
    if (process.env.DATABASE_URL) {
      try {
        const newUser = await prisma.user.create({
          data: {
            email: normalizedEmail,
            passwordHash,
            name: name?.trim() || null,
            phone: phone?.trim() || null,
            role: assignedRole,
            profile: {
              create: {
                state: state || null,
                city: city || null,
              },
            },
          },
        });

        return NextResponse.json(
          {
            success: true,
            message: "Registration successful. You can now sign in.",
            userId: newUser.id,
          },
          { status: 201 }
        );
      } catch {
        // Fall through to shared local store if database connection fails
      }
    }

    // Fallback: persist registered user in shared local store so Sign In works without live DB
    const localUser = saveLocalUser({
      id: `usr-local-${Date.now()}`,
      email: normalizedEmail,
      passwordHash,
      name: name?.trim() || "VASTUU Citizen",
      phone: phone?.trim() || undefined,
      role: appRole,
      state: state || undefined,
      city: city || undefined,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully. You can now sign in.",
        userId: localUser.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred during registration." },
      { status: 500 }
    );
  }
}
