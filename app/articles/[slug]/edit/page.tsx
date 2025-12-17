"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function EditArticle({ params }: { params: { slug: string } }) {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  useEffect(() => {
    fetch(`/api/articles/${params.slug}`)
      .then(res => res.json())
      .then(a => {
        setTitle(a.title)
        setContent(a.content)
      })
  }, [params.slug])

  async function update(e: any) {
    e.preventDefault()

    await fetch(`/api/articles/${params.slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        slug: params.slug,
        content,
        createdAt: new Date().toISOString()
      })
    })

    router.push(`/articles/${params.slug}`)
  }

  async function remove() {
    await fetch(`/api/articles/${params.slug}`, { method: "DELETE" })
    router.push("/")
  }

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Modifier l’article</h1>

      <form onSubmit={update} className="space-y-4">
        <input
          className="w-full border p-2"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <textarea
          className="w-full border p-2 h-40"
          value={content}
          onChange={e => setContent(e.target.value)}
        />

        <div className="space-x-4">
          <button className="bg-blue-600 text-white px-4 py-2">
            Mettre à jour
          </button>

          <button
            type="button"
            onClick={remove}
            className="bg-red-600 text-white px-4 py-2"
          >
            Supprimer
          </button>
        </div>
      </form>
    </main>
  )
}
