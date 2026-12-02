import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import * as Label from '@radix-ui/react-label'
import PageHeader from '@/components/PageHeader'
import { useSeo } from '@/lib/useSeo'
import { site } from '@/site'

// Web3Forms disabled for now. To re-enable: uncomment KEY and the fetch block in onSubmit,
// remove the mailto fallback, and set VITE_WEB3FORMS_KEY in .env.
// const KEY = import.meta.env.VITE_WEB3FORMS_KEY

function Field({ id, label, children }) {
  return (
    <div>
      <Label.Root htmlFor={id} className="text-sm font-medium text-navy-900 dark:text-white">{label}</Label.Root>
      {children}
    </div>
  )
}

export default function Contact() {
  useSeo('Contact', 'Contact Manjeet Drafting Solutions for a CAD drafting quote or product enquiry.')
  const [params] = useSearchParams()
  const product = params.get('product')
  const [status, setStatus] = useState('idle') // idle | sending | ok | error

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
    setStatus('ok')

    // --- Web3Forms (disabled) ---
    // if (!KEY) return setStatus('error')
    // setStatus('sending')
    // try {
    //   const res = await fetch('https://api.web3forms.com/submit', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    //     body: JSON.stringify({ ...data, access_key: KEY, subject: `Website enquiry from ${data.name}`, from_name: site.name }),
    //   })
    //   const json = await res.json()
    //   if (json.success) {
    //     e.currentTarget.reset()
    //     setStatus('ok')
    //   } else setStatus('error')
    // } catch {
    //   setStatus('error')
    // }
  }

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

      <form onSubmit={onSubmit} className="space-y-4 md:col-span-2" noValidate={false}>
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="name" label="Name"><input id="name" name="name" required autoComplete="name" className="field" /></Field>
          <Field id="email" label="Email"><input id="email" name="email" type="email" required autoComplete="email" className="field" /></Field>
        </div>
        <Field id="phone" label="Phone (optional)"><input id="phone" name="phone" type="tel" autoComplete="tel" className="field" /></Field>
        <Field id="message" label="Message">
          <textarea id="message" name="message" required rows={5} defaultValue={product ? `I'd like to enquire about: ${product}\n\n` : ''} className="field" />
        </Field>
        <button type="submit" disabled={status === 'sending'} className="btn btn-dark w-full sm:w-auto">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {status === 'ok' && <span className="text-green-700 dark:text-green-400">Thanks! Your email app should open with your message ready to send.</span>}
          {status === 'error' && <span className="text-red-700 dark:text-red-400">Sorry, that did not send. Please email us directly.</span>}
        </p>
      </form>
    </div>
    </>
  )
}
