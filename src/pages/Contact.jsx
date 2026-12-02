import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import * as Label from '@radix-ui/react-label'
import PageHeader from '@/components/PageHeader'
import { site } from '@/site'

function Field({ id, label, children }) {
  return (
    <div>
      <Label.Root htmlFor={id} className="text-sm font-medium text-navy-900 dark:text-white">{label}</Label.Root>
      {children}
    </div>
  )
}

export default function Contact() {
  const [params] = useSearchParams()
  const product = params.get('product')
  const messageRef = useRef(null)
  const [sent, setSent] = useState(false)

  function onSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    if (data.botcheck) return // honeypot

    // Temporary fallback: open the visitor's email client with the message prefilled.
    const body = `${data.message}

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || '-'}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Website enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  // Prefill after mount so the prerendered HTML matches on hydration.
  useEffect(() => {
    const el = messageRef.current
    if (product && el && !el.value) el.value = `I'd like to enquire about: ${product}

`
  }, [product])

  return (
    <>
    <PageHeader eyebrow="Contact" title="Tell us what you need">
      Product enquiries, quotes or drafting projects. We reply promptly.
    </PageHeader>
    <div className="container-page grid gap-10 py-10 sm:py-14 md:grid-cols-3">
      <div>
        <p className="eyebrow">Get in touch</p>
        <ul className="mt-6 space-y-2 break-words text-sm">
          <li><a className="text-blueprint-dark dark:text-blueprint-light" href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a className="text-blueprint-dark dark:text-blueprint-light" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>
        </ul>
      </div>

      <form onSubmit={onSubmit} className="space-y-4 md:col-span-2">
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="name" label="Name"><input id="name" name="name" required autoComplete="name" className="field" /></Field>
          <Field id="email" label="Email"><input id="email" name="email" type="email" required autoComplete="email" className="field" /></Field>
        </div>
        <Field id="phone" label="Phone (optional)"><input id="phone" name="phone" type="tel" autoComplete="tel" className="field" /></Field>
        <Field id="message" label="Message">
          <textarea id="message" name="message" required rows={5} defaultValue={product ? `I'd like to enquire about: ${product}\n\n` : ''} className="field" />
        </Field>
        <button type="submit" className="btn btn-dark w-full sm:w-auto">Send message</button>
        <p role="status" aria-live="polite" className="text-sm">
          {sent && <span className="text-green-700 dark:text-green-400">Thanks! Your email app should open with your message ready to send.</span>}
        </p>
      </form>
    </div>
    </>
  )
}
