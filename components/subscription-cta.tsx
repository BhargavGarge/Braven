import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check } from "lucide-react"
import Link from "next/link"

export function SubscriptionCTA() {
  const benefits = [
    "Fresh coffee delivered monthly",
    "15% off all orders",
    "Free shipping on subscriptions",
    "Exclusive access to limited blends",
    "Cancel anytime",
  ]

  return (
    <section className="py-16 bg-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Content */}
                <div className="p-8 lg:p-12">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Never Run Out of Great Coffee</h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    Join our coffee subscription and get premium beans delivered to your door every month.
                  </p>

                  <ul className="space-y-3 mb-8">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center">
                        <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button asChild size="lg" className="flex-1">
                      <Link href="/subscription">Start Subscription</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="flex-1 bg-transparent">
                      <Link href="/coffee">Shop Once</Link>
                    </Button>
                  </div>
                </div>

                {/* Image */}
                <div className="relative min-h-[300px] lg:min-h-[400px]">
                  <img
                    src="/coffee-subscription-box-with-premium-coffee-bags.jpg"
                    alt="Coffee subscription"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
