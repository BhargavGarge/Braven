import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Coffee, Users, Award, Leaf } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const values = [
    {
      icon: Coffee,
      title: "Quality First",
      description: "We source only the finest beans from sustainable farms around the world.",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building relationships with farmers and customers is at the heart of what we do.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Our master roasters bring decades of experience to every batch.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "We're committed to environmental responsibility and ethical sourcing.",
    },
  ]

  const team = [
    {
      name: "Sarah Chen",
      role: "Founder & Head Roaster",
      image: "/professional-woman-coffee-roaster.jpg",
      bio: "With 15 years in the coffee industry, Sarah founded BrewHaven to share her passion for exceptional coffee.",
    },
    {
      name: "Marcus Rodriguez",
      role: "Master Roaster",
      image: "/professional-man-coffee-roaster.jpg",
      bio: "Marcus brings artistry to every roast, ensuring each batch meets our exacting standards.",
    },
    {
      name: "Emma Thompson",
      role: "Sourcing Director",
      image: "/professional-woman-coffee-sourcing.jpg",
      bio: "Emma travels the world to build relationships with coffee farmers and source the finest beans.",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="mb-4">Our Story</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Crafting Exceptional Coffee Since 2015
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                From a small roastery in Portland to serving coffee lovers nationwide, BrewHaven has been dedicated to
                bringing you the world's finest coffee beans, roasted to perfection.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Journey</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    BrewHaven began as a dream in a small Portland garage, where our founder Sarah Chen spent countless
                    hours perfecting her roasting technique. What started as a passion project quickly grew into
                    something much bigger.
                  </p>
                  <p>
                    Today, we work directly with coffee farmers from around the world, ensuring fair trade practices and
                    sustainable farming methods. Every bean that enters our roastery is carefully selected for its
                    unique characteristics and potential.
                  </p>
                  <p>
                    Our commitment to quality extends beyond just great coffee. We believe in building a community of
                    coffee lovers who appreciate the craft, the story, and the people behind every cup.
                  </p>
                </div>
                <div className="mt-8">
                  <Button asChild size="lg">
                    <Link href="/coffee">Explore Our Coffee</Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/coffee-beans-roasting-in-a-modern-roastery-with-wa.jpg"
                  alt="Coffee roasting process"
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                These principles guide everything we do, from sourcing to roasting to serving our customers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The passionate people behind BrewHaven who make exceptional coffee possible.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                      <img
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-muted-foreground text-sm">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Experience BrewHaven?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of coffee lovers who trust us for their daily brew.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link href="/coffee">Shop Coffee</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <Link href="/subscription">Start Subscription</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
