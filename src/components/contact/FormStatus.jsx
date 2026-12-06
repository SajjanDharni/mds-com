import { site } from '@/site'

const success = 'text-green-700 dark:text-green-400'
const messages = {
  sent: [success, 'Thanks! Your message has been sent.'],
  mailto: [success, 'Thanks! Your email app should open with your message ready to send.'],
  error: ['text-red-700 dark:text-red-400', `Sorry, your message could not be sent. Please email us at ${site.email}.`],
}

export default function FormStatus({ status }) {
  const [className, message] = messages[status] ?? []
  return (
    <p role="status" aria-live="polite" className="text-sm">
      {message && <span className={className}>{message}</span>}
    </p>
  )
}
