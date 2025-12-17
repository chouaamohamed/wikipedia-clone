"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export default function NewArticle() {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  async function submit(e: any) {
    e.preventDefault()
    const slug = title.toLowerCase().replace(/\s+/g, "-")

    await fetch("/api/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        slug,
        content,
        createdAt: new Date().toISOString()
      })
    })

    router.push("/")
  }

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Créer un article</h1>

      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full border p-2"
          placeholder="Titre"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <textarea
          className="w-full border p-2 h-40"
          placeholder="Contenu"
          value={content}
          onChange={e => setContent(e.target.value)}
          required
        />

        <button className="bg-blue-600 text-white px-4 py-2">
          Enregistrer
        </button>
      </form>
    </main>
  )
}
