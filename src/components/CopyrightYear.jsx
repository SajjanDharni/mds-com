import { useEffect, useState } from 'react'

// Starts as the build year so the prerendered HTML matches, then updates to the visitor's year.
export default function CopyrightYear() {
  const [year, setYear] = useState(__BUILD_YEAR__)
  useEffect(() => setYear(new Date().getFullYear()), [])
  return year
}
