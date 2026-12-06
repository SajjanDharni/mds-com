// Business details live in src/content/site.json; edit that file, not this one.
import data from '@/content/site.json'

export const site = {
  ...data,
  email: data.emails[0], // main address, used by the contact form messages
}

export const nav = data.nav
