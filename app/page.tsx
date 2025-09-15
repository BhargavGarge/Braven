import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Hero } from "@/components/hero"
import { FeaturedProducts } from "@/components/featured-products"
import { SubscriptionCTA } from "@/components/subscription-cta"
import { Features } from "@/components/features"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <FeaturedProducts />
        <SubscriptionCTA />
      </main>
      <Footer />
    </div>
  )
}
