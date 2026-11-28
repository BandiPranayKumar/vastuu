/**
 * VASTUU PostgreSQL Database Seeder
 * Populates real Pan-India lost and found reports and demo accounts.
 */

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting VASTUU Database Seeding...");

  // 1. Seed Core Platform Users
  const defaultPassword = await bcrypt.hash("User@2026", 10);
  const adminPassword = await bcrypt.hash("Super@2026", 10);

  const admin = await prisma.user.upsert({
    where: { email: "superadmin@vastuu.in" },
    update: {},
    create: {
      email: "superadmin@vastuu.in",
      passwordHash: adminPassword,
      name: "VASTUU Platform Admin",
      role: "PLATFORM_ADMIN",
      phone: "+91 90000 00001",
      isVerified: true,
      profile: {
        create: {
          city: "New Delhi",
          state: "Delhi (NCT)",
        },
      },
    },
  });

  const citizen = await prisma.user.upsert({
    where: { email: "user@vastuu.in" },
    update: {},
    create: {
      email: "user@vastuu.in",
      passwordHash: defaultPassword,
      name: "Aarav Sharma",
      role: "USER",
      phone: "+91 98765 43210",
      isVerified: true,
      profile: {
        create: {
          city: "Hyderabad",
          state: "Telangana",
        },
      },
    },
  });

  console.log("✅ Seeded core users:", admin.email, citizen.email);

  // 2. Seed Initial Reports
  const reportsData = [
    {
      id: "rep-hyd-01",
      userId: citizen.id,
      type: "LOST" as const,
      title: "Black Dell XPS 15 9520 Laptop",
      category: "electronics",
      brand: "Dell",
      modelName: "XPS 15",
      color: "Black / Platinum Silver",
      description: "High-spec developer laptop in a grey Tomtoc padded neoprene sleeve with USB-C 130W charger.",
      state: "Telangana",
      city: "Hyderabad",
      approxLocation: "Begumpet Airport Metro Corridor",
      latitude: 17.4435,
      longitude: 78.4682,
      eventDate: new Date(Date.now() - 2 * 3600 * 1000),
    },
    {
      id: "rep-del-02",
      userId: citizen.id,
      type: "FOUND" as const,
      title: "Natural Titanium iPhone 15 Pro (256GB)",
      category: "electronics",
      brand: "Apple",
      modelName: "iPhone 15 Pro",
      color: "Natural Titanium",
      description: "Found at charging counter with transparent ESR MagSafe case. Screen locked with airline ticket stub.",
      state: "Delhi (NCT)",
      city: "Delhi",
      approxLocation: "IGI Airport Terminal 3 (Concourse Gate 28)",
      latitude: 28.5562,
      longitude: 77.1000,
      eventDate: new Date(Date.now() - 4 * 3600 * 1000),
    },
    {
      id: "rep-blr-03",
      userId: citizen.id,
      type: "LOST" as const,
      title: "Titan Octane Chronograph Steel Watch",
      category: "jewellery-watches",
      brand: "Titan",
      modelName: "Octane Active",
      color: "Silver & Navy Blue",
      description: "Stainless steel linked bracelet with dark navy sunray dial and silver indices.",
      state: "Karnataka",
      city: "Bengaluru",
      approxLocation: "KSR Bengaluru Railway Station Platform 1",
      latitude: 12.9781,
      longitude: 77.5695,
      eventDate: new Date(Date.now() - 24 * 3600 * 1000),
    },
    {
      id: "rep-bom-04",
      userId: citizen.id,
      type: "FOUND" as const,
      title: "Wildcraft 45L Rucksack Trekking Backpack",
      category: "luggage-travel",
      brand: "Wildcraft",
      modelName: "Trailblazer 45",
      color: "Forest Green & Slate",
      description: "45-litre rucksack with fluorescent rain cover. Handed over to CSMT Station Central Custody Desk.",
      state: "Maharashtra",
      city: "Mumbai",
      approxLocation: "CSMT Central Station Main Concourse",
      latitude: 18.9401,
      longitude: 72.8354,
      eventDate: new Date(Date.now() - 36 * 3600 * 1000),
    },
  ];

  for (const r of reportsData) {
    await prisma.report.upsert({
      where: { id: r.id },
      update: {},
      create: r,
    });
  }

  console.log(`✅ Seeded ${reportsData.length} Pan-India reports.`);
  console.log("✨ Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
