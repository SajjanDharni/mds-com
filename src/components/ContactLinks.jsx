import { site } from '@/site'

// <li> items for every email and phone number in site.json.
export function EmailLinks({ className }) {
  return site.emails.map((email) => (
    <li key={email}><a className={className} href={`mailto:${email}`}>{email}</a></li>
  ))
}

export function PhoneLinks({ className }) {
  return site.phones.map(({ label, number }) => (
    <li key={number}>
      {label && `${label}: `}
      <a className={className} href={`tel:${number.replace(/[^+\d]/g, '')}`}>{number}</a>
    </li>
  ))
}
