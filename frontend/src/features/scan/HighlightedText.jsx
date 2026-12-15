export default function HighlightedText({ text, flags }) {
  const parts = []
  let last = 0

  flags.forEach((f, i) => {
    parts.push(text.slice(last, f.start))
    parts.push(
      <mark key={i} title={f.reason} className="rounded bg-red-200">
        {text.slice(f.start, f.end)}
      </mark>,
    )
    last = f.end
  })
  parts.push(text.slice(last))

  return <p className="whitespace-pre-wrap">{parts}</p>
}