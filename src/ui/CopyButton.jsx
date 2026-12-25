import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'

export default function CopyButton({ text, label, className = 'btn btn-ghost' }) {
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 2000)
    return () => clearTimeout(timer)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <button type="button" onClick={copy} className={className}>
      {status === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span aria-live="polite">{{ idle: label, copied: 'Copied', failed: "Couldn't copy" }[status]}</span>
    </button>
  )
}
