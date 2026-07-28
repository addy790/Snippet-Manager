import SnippetForm from "@/components/SnippetForm";
import SnippetList from "@/components/SnippetList";

async function getSnippets() {
  const res = await fetch("http://localhost:3000/api/snippets", {
    cache: "no-store",
  });
  return res.json();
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