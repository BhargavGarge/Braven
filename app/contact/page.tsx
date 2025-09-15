import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Roastery",
      details: ["1234 Coffee Street", "Portland, OR 97201", "United States"],
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "Mon-Fri: 8AM-6PM PST", "Sat-Sun: 9AM-4PM PST"],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["hello@brewhaven.com", "support@brewhaven.com", "wholesale@brewhaven.com"],
    },
    {
      icon: Clock,
      title: "Roastery Hours",
      details: ["Monday-Friday: 7AM-7PM", "Saturday: 8AM-6PM", "Sunday: 9AM-5PM"],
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
              <Badge className="mb-4">Get In Touch</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Contact BrewHaven</h1>
              <p className="text-xl text-muted-foreground mb-8">
                Have questions about our coffee, need help with your order, or want to learn more about wholesale
                opportunities? We'd love to hear from you.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {contactInfo.map((info, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                      <info.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-3">{info.title}</h3>
                    <div className="space-y-1">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-muted-foreground text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form and Map */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
                <ContactForm />
              </div>

              {/* Map Placeholder */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Find Our Roastery</h2>
                <div className="bg-muted rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Interactive map would be here</p>
                    <p className="text-sm text-muted-foreground mt-2">1234 Coffee Street, Portland, OR 97201</p>
                  </div>
                </div>
                <div className="mt-6 space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Parking</h3>
                    <p className="text-muted-foreground text-sm">
                      Free parking available in our lot behind the building. Street parking also available.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Public Transit</h3>
                    <p className="text-muted-foreground text-sm">
                      We're located just 2 blocks from the MAX Blue Line Coffee Street station.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
                <p className="text-lg text-muted-foreground">
                  Quick answers to common questions. Can't find what you're looking for? Contact us directly.
                </p>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">What are your shipping options?</h3>
                    <p className="text-muted-foreground">
                      We offer free standard shipping on orders over $35. Express shipping is available for $9.99.
                      Subscriptions always include free shipping.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">How fresh is your coffee?</h3>
                    <p className="text-muted-foreground">
                      All coffee is roasted to order and shipped within 24-48 hours of roasting. You'll receive your
                      coffee within 2-5 business days of roasting.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Do you offer wholesale pricing?</h3>
                    <p className="text-muted-foreground">
                      Yes! We work with cafes, restaurants, and offices. Contact us at wholesale@brewhaven.com for
                      pricing and minimum order information.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Can I visit your roastery?</h3>
                    <p className="text-muted-foreground">
                      We offer free roastery tours every Saturday at 10AM and 2PM. No reservation required, just show
                      up!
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
