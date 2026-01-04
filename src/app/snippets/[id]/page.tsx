import { db } from "@/db";
import { notFound } from "next/navigation";

export default async function SnippetShowPage(props: any) {
  const { id } = await props.params;

  const snippet = await db.snippet.findFirst({
    where: { id: parseInt(id) },
  });
  if (!snippet) {
    return notFound();
  }

  return (
    <>
      <div className="flex m-2 justify-between items-center">
        <h1 className="text-xl font-bold">Snippets</h1>
        <div>
          <button className="border p-2 rounded">New</button>
          <button className="border p-2 rounded">New</button>
        </div>
      </div>
      <pre className="p-3 border rounded bg-gray-200 border-gray-200">
        {snippet.code}
      </pre>
    </>
  );
}
