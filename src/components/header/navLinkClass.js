export const navLinkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? 'text-blueprint-light' : 'text-slate-300 hover:text-white'
  }`
