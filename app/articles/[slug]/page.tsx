import { notFound, redirect } from "next/navigation"

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const res = await fetch(
    `http://localhost:3000/api/articles/${slug}`,
    { cache: "no-store" }
  )

  if (!res.ok) {
    notFound()
  }

  const article = await res.json()

  async function update(formData: FormData) {
    "use server"

    await fetch(`http://localhost:3000/api/articles/${slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...article,
        title: formData.get("title"),
        content: formData.get("content"),
      }),
    })

    redirect(`/`)
  }

  async function remove() {
    "use server"

    await fetch(`http://localhost:3000/api/articles/${slug}`, {
      method: "DELETE",
    })

    redirect("/")
  }

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Article</h1>

      <form action={update} className="space-y-4">
        <input
          name="title"
          defaultValue={article.title}
          className="w-full border p-2 text-xl font-bold"
        />

        <textarea
          name="content"
          defaultValue={article.content}
          className="w-full border p-2 h-48"
        />

        <div className="flex gap-4">
          <button className="bg-blue-600 text-white px-4 py-2">
            Modifier
          </button>

          <button
            formAction={remove}
            className="bg-red-600 text-white px-4 py-2"
          >
            Supprimer
          </button>
        </div>
      </form>

      <a href="/" className="block mt-6 text-blue-600 underline">
        ← Retour
      </a>
    </main>
  )
}
