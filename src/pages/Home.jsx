import CallToAction from '@/components/home/CallToAction'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import Hero from '@/components/home/Hero'
import RecentWork from '@/components/home/RecentWork'
import WhyUs from '@/components/home/WhyUs'
import pages from '@/content/pages.json'

const text = pages.home

export default function Home() {
  return (
    <>
      <Hero {...text.hero} />
      <FeaturedProducts {...text.products} />
      <WhyUs {...text.why} />
      <RecentWork {...text.work} />
      <CallToAction {...text.cta} />
    </>
  )
}
