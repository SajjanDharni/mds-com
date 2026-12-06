import { Link } from 'react-router-dom'
import Logo from '@/components/Logo'
import { site } from '@/site'

// First word of the business name is set large, the rest sits underneath.
const [first, ...rest] = site.name.split(' ')

export default function BrandLink() {
  return (
    <Link to="/" aria-label={`${site.name} home`} className="flex items-center gap-2.5">
      <Logo onDark className="h-10 w-auto sm:h-12" />
      <span className="leading-tight">
        <span className="block text-sm font-black uppercase tracking-wide text-white sm:text-base">{first}</span>
        <span className="block text-[0.6rem] font-bold uppercase tracking-[0.18em] text-blueprint-light sm:text-[0.68rem]">{rest.join(' ')}</span>
      </span>
    </Link>
  )
}
