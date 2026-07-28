import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create first snippet
  await prisma.snippet.create({
    data: {
      title: "Hello World",
      code: "console.log('hello');",
      language: "javascript",
    },
  });

  // Create second snippet
  await prisma.snippet.create({
    data: {
      title: "Sum Function",
      code: "int sum(int a, int b) { return a + b; }",
      language: "cpp",
    },
  });

  console.log("Seeded 2 snippets!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });