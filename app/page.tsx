import SnippetForm from "@/components/SnippetForm";
import SnippetList from "@/components/SnippetList";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function getSnippets() {
  return prisma.snippet.findMany();
}

export default async function Home() {
  const snippets = await getSnippets();

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Snippet Manager</h1>
      <SnippetForm />
      <SnippetList snippets={snippets} showDelete={true} />
    </main>
  );
}