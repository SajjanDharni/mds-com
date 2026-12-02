import ReactMarkdown from 'react-markdown'

export default function Markdown({ children }) {
  return (
    <div className="prose prose-slate max-w-none dark:prose-invert prose-headings:text-navy-900 dark:prose-headings:text-white prose-a:text-blueprint-dark dark:prose-a:text-blueprint-light">
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  )
}
