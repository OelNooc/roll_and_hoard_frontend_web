import type { ReactNode } from 'react'

export default function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="mb-4 font-display text-4xl font-extrabold">{title}</h1>
      {children}
    </section>
  )
}
