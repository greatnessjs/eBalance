import { messaging } from "../src/config/firebase";
import { prisma } from "../src/config/prisma";

async function main() {
  const userId = process.argv[2];
  const tokens = await prisma.deviceToken.findMany({ where: { userId } });
  console.log("tokens:", tokens);

  if (!messaging) {
    console.error("messaging is NULL — Firebase admin credentials not loaded");
    process.exit(1);
  }

  for (const t of tokens) {
    try {
      const id = await messaging.send({
        token: t.token,
        notification: { title: "Debug test", body: "Direct send test" },
      });
      console.log("SUCCESS", t.token.slice(0, 20), id);
    } catch (err: any) {
      console.error("FAILURE", t.token.slice(0, 20), err.code, err.message);
    }
  }

  await prisma.$disconnect();
}

main();
