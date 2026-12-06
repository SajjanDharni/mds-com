import ContactForm from '@/components/contact/ContactForm'
import PageHeader from '@/components/PageHeader'
import pages from '@/content/pages.json'

const text = pages.contact

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow={text.eyebrow} title={text.title}>
        {text.intro}
      </PageHeader>
      <div className="container-page section">
        <ContactForm />
      </div>
    </>
  )
}
