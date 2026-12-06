import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Field from '@/components/contact/Field'
import FormStatus from '@/components/contact/FormStatus'
import { sendEnquiry, usesEmailClient } from '@/lib/sendEnquiry'

export default function ContactForm() {
  const [params] = useSearchParams()
  const product = params.get('product')
  const messageRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | error
  const [ready, setReady] = useState(false)

  // The prerendered form has no handler yet, so sending stays disabled until React takes over.
  useEffect(() => setReady(true), [])

  // Prefill after mount, never during render, so the prerendered HTML matches on hydration.
  useEffect(() => {
    const el = messageRef.current
    if (product && el && !el.value) el.value = `I'd like to enquire about: ${product}\n\n`
  }, [product])

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.botcheck) return // honeypot

    if (!usesEmailClient) setStatus('sending')
    try {
      const result = await sendEnquiry(data)
      // Keep the typed message when it was only handed to the visitor's email app.
      if (result === 'sent') form.reset()
      setStatus(result)
    } catch {
      setStatus('error')
    }
  }

  return (
    <form method="post" onSubmit={onSubmit} className="mx-auto max-w-2xl space-y-4">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Name" required><input id="name" name="name" required autoComplete="name" className="field" /></Field>
        <Field id="email" label="Email" required><input id="email" name="email" type="email" required autoComplete="email" className="field" /></Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="company" label="Company name (optional)"><input id="company" name="company" autoComplete="organization" className="field" /></Field>
        <Field id="phone" label="Phone (optional)"><input id="phone" name="phone" type="tel" autoComplete="tel" className="field" /></Field>
      </div>
      <Field id="message" label="Message" required>
        <textarea ref={messageRef} id="message" name="message" required rows={5} className="field" />
      </Field>
      <button type="submit" disabled={!ready || status === 'sending'} className="btn btn-dark w-full disabled:opacity-60 sm:w-auto">
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <FormStatus status={status} />
    </form>
  )
}
