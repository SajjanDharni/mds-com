import { Link } from 'react-router-dom'
import { useSeo } from '@/lib/useSeo'

export default function NotFound() {
  useSeo('Page not found')
  return (
    <div className="container-page py-20 text-center">
      <h1 className="text-3xl font-black text-navy-900 dark:text-white">Page not found</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-dark mt-6">Back to home</Link>
    </div>
  )
}
