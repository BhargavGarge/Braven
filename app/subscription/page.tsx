import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Coffee, Truck, Gift, Star } from "lucide-react"

export default function SubscriptionPage() {
  const plans = [
    {
      name: "Explorer",
      price: 19.99,
      frequency: "month",
      bags: 1,
      description: "Perfect for trying new flavors",
      features: [
        "1 bag of coffee per month",
        "Rotating selection of origins",
        "Free shipping",
        "15% off additional purchases",
        "Cancel anytime",
      ],
      popular: false,
    },
    {
      name: "Enthusiast",
      price: 34.99,
      frequency: "month",
      bags: 2,
      description: "For the serious coffee lover",
      features: [
        "2 bags of coffee per month",
        "Mix of single origins and blends",
        "Free shipping",
        "20% off additional purchases",
        "Exclusive limited releases",
        "Cancel anytime",
      ],
      popular: true,
    },
    {
      name: "Connoisseur",
      price: 49.99,
      frequency: "month",
      bags: 3,
      description: "The ultimate coffee experience",
      features: [
        "3 bags of coffee per month",
        "Premium single origins",
        "Free shipping",
        "25% off additional purchases",
        "First access to new releases",
        "Personalized tasting notes",
        "Cancel anytime",
      ],
      popular: false,
    },
  ]

  const benefits = [
    {
      icon: Coffee,
      title: "Freshly Roasted",
      description: "Coffee roasted within 48 hours of shipping",
    },
    {
      icon: Truck,
      title: "Free Delivery",
      description: "Free shipping on all subscription orders",
    },
    {
      icon: Gift,
      title: "Surprise & Delight",
      description: "Discover new origins and flavors each month",
    },
    {
      icon: Star,
      title: "Member Perks",
      description: "Exclusive discounts and early access to new releases",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="mb-4">Coffee Subscription</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Never Run Out of Great Coffee</h1>
              <p className="text-xl text-muted-foreground mb-8">
                Get freshly roasted, premium coffee delivered to your door every month. Discover new origins, support
                sustainable farming, and enjoy the convenience of automatic delivery.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Subscribe?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join thousands of coffee lovers who trust BrewHaven for their monthly coffee fix.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <benefit.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Plans */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Plan</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Select the subscription that fits your coffee consumption and budget.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan, index) => (
                <Card key={index} className={`relative ${plan.popular ? "ring-2 ring-primary shadow-lg" : ""}`}>
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2">Most Popular</Badge>
                  )}
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">${plan.price}</span>
                      <span className="text-muted-foreground">/{plan.frequency}</span>
                    </div>
                    <p className="text-muted-foreground mt-2">{plan.description}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full" size="lg" variant={plan.popular ? "default" : "outline"}>
                      Start {plan.name} Plan
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Getting started with your coffee subscription is simple and flexible.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-2">Choose Your Plan</h3>
                <p className="text-muted-foreground">
                  Select the subscription plan that matches your coffee consumption and preferences.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-2">We Curate & Roast</h3>
                <p className="text-muted-foreground">
                  Our experts select premium beans and roast them fresh just before shipping.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-2">Enjoy Fresh Coffee</h3>
                <p className="text-muted-foreground">
                  Receive your coffee within 2-3 days and enjoy the perfect cup every morning.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Can I skip a month or pause my subscription?</h3>
                    <p className="text-muted-foreground">
                      Yes! You can skip any month or pause your subscription at any time through your account dashboard.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">When will I be charged?</h3>
                    <p className="text-muted-foreground">
                      You'll be charged on the same date each month. Your first shipment will arrive within 2-3 business
                      days.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Can I change my plan?</h3>
                    <p className="text-muted-foreground">
                      You can upgrade or downgrade your plan at any time. Changes will take effect with your next
                      shipment.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">What if I don't like a coffee?</h3>
                    <p className="text-muted-foreground">
                      We stand behind our coffee quality. If you're not satisfied, contact us and we'll make it right.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
