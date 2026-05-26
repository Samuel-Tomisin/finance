"use client"


export default function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[60vh] gap-4">
      <div className="text-5xl">🚧</div>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="text-gray-500 text-sm">This page is coming soon.</p>
    </div>
  )
}