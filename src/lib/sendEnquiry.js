import { site } from '@/site'

const accessKey = import.meta.env.VITE_WEB3FORMS_KEY

// Without a key (e.g. a build with no .env), open the visitor's email client instead.
export const usesEmailClient = !accessKey

// Delivers a contact form submission. Resolves to 'sent' or 'mailto'; throws if sending fails.
export async function sendEnquiry(data) {
  const subject = `Website enquiry from ${data.name}`

  if (usesEmailClient) {
    const body = `${data.message}

Name: ${data.name}
Email: ${data.email}
Company: ${data.company || '-'}
Phone: ${data.phone || '-'}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    return 'mailto'
  }

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...data, access_key: accessKey, subject }),
  })
  const result = await res.json()
  if (!result.success) throw new Error(result.message)
  return 'sent'
}
