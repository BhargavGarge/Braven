import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ProductCard } from "@/components/product-card"
import products from "@/data/products.json"

export function FeaturedProducts() {
  // Get first 3 products as featured
  const featuredProducts = products.slice(0, 3)

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Coffee</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular blends and single-origin selections
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/coffee">View All Coffee</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
