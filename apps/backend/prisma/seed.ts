import { PrismaClient } from "@prisma/client";
import * as argon2 from "argon2";
import { defaultCategories } from "../src/seed/defaultCategories";

const prisma = new PrismaClient();

async function seedDefaultCategories() {
  for (const category of defaultCategories) {
    // Prisma's generated compound-unique filter (userId_name) rejects an
    // explicit null for the nullable half, so upsert-by-that-key isn't an
    // option here — findFirst + create/update instead.
    // eslint-disable-next-line no-await-in-loop
    const existing = await prisma.category.findFirst({ where: { userId: null, name: category.name } });
    if (existing) {
      // eslint-disable-next-line no-await-in-loop
      await prisma.category.update({
        where: { id: existing.id },
        data: { icon: category.icon, color: category.color, type: category.type },
      });
    } else {
      // eslint-disable-next-line no-await-in-loop
      await prisma.category.create({ data: { ...category, userId: null, isDefault: true } });
    }
  }
  // eslint-disable-next-line no-console
  console.log(`Seeded ${defaultCategories.length} default categories`);
}

async function seedDemoUser() {
  const email = "demo@ebalance.app";
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    // eslint-disable-next-line no-console
    console.log("Demo user already exists, skipping");
    return;
  }

  const passwordHash = await argon2.hash("Password123!");
  const user = await prisma.user.create({
    data: {
      email,
      fullName: "Demo User",
      passwordHash,
      authCredentials: { create: { provider: "EMAIL", providerId: email, secret: passwordHash } },
    },
  });

  const foodCategory = await prisma.category.findFirst({ where: { name: "Food", userId: null } });
  const transportCategory = await prisma.category.findFirst({ where: { name: "Transport", userId: null } });

  const now = new Date();
  await prisma.transaction.createMany({
    data: [
      {
        userId: user.id,
        categoryId: null,
        type: "INCOME",
        amount: 45_000_00,
        sourceAccount: "BANK",
        bankName: "GTBank",
        description: "Monthly salary",
        occurredAt: new Date(now.getFullYear(), now.getMonth(), 1),
        origin: "MANUAL",
      },
      {
        userId: user.id,
        categoryId: foodCategory?.id ?? null,
        type: "EXPENSE",
        amount: 8_000_00,
        sourceAccount: "CASH",
        merchant: "Chicken Republic",
        occurredAt: new Date(now.getFullYear(), now.getMonth(), 5),
        origin: "MANUAL",
      },
      {
        userId: user.id,
        categoryId: transportCategory?.id ?? null,
        type: "EXPENSE",
        amount: 3_500_00,
        sourceAccount: "WALLET",
        merchant: "Uber",
        occurredAt: new Date(now.getFullYear(), now.getMonth(), 6),
        origin: "MANUAL",
      },
    ],
  });

  if (foodCategory) {
    await prisma.budget.create({
      data: {
        userId: user.id,
        categoryId: foodCategory.id,
        amount: 30_000_00,
        periodMonth: now.getMonth() + 1,
        periodYear: now.getFullYear(),
      },
    });
  }

  // eslint-disable-next-line no-console
  console.log(`Seeded demo user ${email} / Password123!`);
}

async function main() {
  await seedDefaultCategories();
  if (process.env.NODE_ENV !== "production") {
    await seedDemoUser();
  }
}

main()
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
