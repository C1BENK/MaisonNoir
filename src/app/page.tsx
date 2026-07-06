import { Header } from '@/components/coffee/header'
import { Hero } from '@/components/coffee/hero'
import { FeaturedCoffees } from '@/components/coffee/featured-coffees'
import { BrewProcess } from '@/components/coffee/brew-process'
import { Menu } from '@/components/coffee/menu'
import { RoastLevels } from '@/components/coffee/roast-levels'
import { CoffeeQuotes } from '@/components/coffee/quotes'
import { Story } from '@/components/coffee/story'
import { Testimonials } from '@/components/coffee/testimonials'
import { Visit } from '@/components/coffee/visit'
import { Footer } from '@/components/coffee/footer'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#14090a] text-[#f5ebe0] overflow-x-hidden">
      <Header />
      <Hero />
      <FeaturedCoffees />
      <BrewProcess />
      <Menu />
      <RoastLevels />
      <CoffeeQuotes />
      <Story />
      <Testimonials />
      <Visit />
      <Footer />
    </main>
  )
}
