import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container-page py-20 text-center">
      <h1 className="text-heading text-3xl font-black">Page not found</h1>
      <p className="text-muted mt-2">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-dark mt-6">Back to home</Link>
    </div>
  )
}
