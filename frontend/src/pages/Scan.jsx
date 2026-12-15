import { useState } from 'react'
import { scanJob } from '../lib/api'
import HighlightedText from '../features/scan/HighlightedText'

export default function Scan() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)

  async function handleScan() {
    const data = await scanJob(text)
    setResult({ ...data, text })
  }

  return (
    <main className="mx-auto max-w-2xl space-y-4 p-8">
      <h1 className="text-3xl font-bold">CareerGuard</h1>
      <textarea
        className="h-40 w-full rounded-lg border p-3"
        placeholder="Paste a job description"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-40"
        onClick={handleScan}
        disabled={!text.trim()}
      >
        Scan job
      </button>

      {result && (
        <section className="space-y-2">
          <p className="font-semibold">Risk score: {result.score}/100</p>
          <HighlightedText text={result.text} flags={result.flags} />
          <ul className="list-disc pl-5">
            {result.flags.map((f, i) => (
              <li key={i}>{f.reason}</li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}