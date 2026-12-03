import { execSync, spawn } from "child_process";
import path from "path";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

async function syncDatabaseAndSeed() {
  if (!process.env.DATABASE_URL) {
    console.log("ℹ️ DATABASE_URL not configured — running with local fallback stores.");
    return;
  }

  if (!process.env.DIRECT_URL) {
    process.env.DIRECT_URL = process.env.DATABASE_URL;
  }

  console.log("🗄️ DATABASE_URL detected — pushing Prisma schema to PostgreSQL...");
  execSync("npx prisma db push --skip-generate", { stdio: "inherit" });

  const prisma = new PrismaClient();
  try {
    const users = [
      {
        email: "superadmin@vastuu.in",
        pass: "Super@2026",
        name: "VASTUU Platform Admin",
        role: "PLATFORM_ADMIN",
        phone: "+91 90000 00001",
        city: "New Delhi",
        state: "Delhi (NCT)",
      },
      {
        email: "user@vastuu.in",
        pass: "User@2026",
        name: "Aarav Sharma",
        role: "USER",
        phone: "+91 98765 43210",
        city: "Hyderabad",
        state: "Telangana",
      },
      {
        email: "staff@findnet.in",
        pass: "Staff@2026",
        name: "Vikram Malhotra",
        role: "ORG_STAFF",
        phone: "+91 94567 89012",
        city: "Delhi",
        state: "Delhi (NCT)",
      },
      {
        email: "admin@findnet.in",
        pass: "Admin@2026",
        name: "Capt. Rajesh Iyer",
        role: "ORG_ADMIN",
        phone: "+91 99887 76655",
        city: "Mumbai",
        state: "Maharashtra",
      },
    ];

    let citizenId = null;
    for (const u of users) {
      const passwordHash = await bcrypt.hash(u.pass, 10);
      const record = await prisma.user.upsert({
        where: { email: u.email },
        update: {},
        create: {
          email: u.email,
          passwordHash,
          name: u.name,
          role: u.role,
          phone: u.phone,
          isVerified: true,
          profile: {
            create: { city: u.city, state: u.state },
          },
        },
      });
      if (u.email === "user@vastuu.in") citizenId = record.id;
    }

    const seedReports = [
      {
        id: "rep-hyd-01",
        type: "LOST",
        title: "Black Dell XPS 15 9520 Laptop",
        category: "electronics",
        brand: "Dell",
        modelName: "XPS 15",
        color: "Black / Platinum Silver",
        description:
          "High-spec developer laptop in a grey Tomtoc padded neoprene sleeve with USB-C 130W charger. Left on waiting bench near Gate 4 departure lounge.",
        state: "Telangana",
        city: "Hyderabad",
        approxLocation: "Begumpet Airport Metro Corridor",
        latitude: 17.4435,
        longitude: 78.4682,
        imageUrl: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
      },
      {
        id: "rep-del-02",
        type: "FOUND",
        title: "Natural Titanium iPhone 15 Pro (256GB)",
        category: "electronics",
        brand: "Apple",
        modelName: "iPhone 15 Pro",
        color: "Natural Titanium",
        description:
          "Found at charging counter with transparent ESR MagSafe case. Screen locked, emergency contact shows an airline boarding stub inside.",
        state: "Delhi (NCT)",
        city: "Delhi",
        approxLocation: "IGI Airport Terminal 3 (Concourse Gate 28)",
        latitude: 28.5562,
        longitude: 77.1,
        imageUrl: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&q=80",
      },
      {
        id: "rep-blr-03",
        type: "LOST",
        title: "Titan Octane Chronograph Steel Watch",
        category: "jewellery-watches",
        brand: "Titan",
        modelName: "Octane Active",
        color: "Silver & Navy Blue",
        description:
          "Stainless steel linked bracelet with dark navy sunray dial and silver indices. Small surface scuff on outer tachymeter bezel.",
        state: "Karnataka",
        city: "Bengaluru",
        approxLocation: "KSR Bengaluru Railway Station Platform 1",
        latitude: 12.9781,
        longitude: 77.5695,
        imageUrl: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400&q=80",
      },
      {
        id: "rep-bom-04",
        type: "FOUND",
        title: "Wildcraft 45L Rucksack Trekking Backpack",
        category: "luggage-travel",
        brand: "Wildcraft",
        modelName: "Trailblazer 45",
        color: "Forest Green & Slate",
        description:
          "45-litre rucksack with fluorescent rain cover stowed in bottom pocket. Handed over to CSMT Station Central Custody Desk.",
        state: "Maharashtra",
        city: "Mumbai",
        approxLocation: "CSMT Central Station Main Concourse",
        latitude: 18.9401,
        longitude: 72.8354,
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
      },
    ];

    if (citizenId) {
      for (const r of seedReports) {
        const { imageUrl, ...reportData } = r;
        await prisma.report.upsert({
          where: { id: reportData.id },
          update: {},
          create: {
            ...reportData,
            userId: citizenId,
            eventDate: new Date(),
            images: {
              create: [{ url: imageUrl, isPrimary: true }],
            },
          },
        });
      }
    }

    console.log("✅ PostgreSQL schema & initial seed synchronized.");
  } finally {
    await prisma.$disconnect();
  }
}

async function main() {
  try {
    await syncDatabaseAndSeed();
  } catch (err) {
    console.error("⚠️ Database sync warning (continuing server startup):", err?.message || err);
  }

  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const child = spawn(process.execPath, [nextBin, "start"], { stdio: "inherit" });

  process.on("SIGTERM", () => child.kill("SIGTERM"));
  process.on("SIGINT", () => child.kill("SIGINT"));
  child.on("exit", (code) => process.exit(code ?? 0));
}

main();
