"use client"

import { Coffee, Truck, Award, Leaf } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      icon: Coffee,
      title: "Premium Quality",
      description: "Hand-selected beans from the world's finest coffee regions",
    },
    {
      icon: Truck,
      title: "Fresh Delivery",
      description: "Roasted to order and shipped within 24 hours",
    },
    {
      icon: Award,
      title: "Expert Roasting",
      description: "Crafted by our master roasters with decades of experience",
    },
    {
      icon: Leaf,
      title: "Sustainable Sourcing",
      description: "Ethically sourced and environmentally responsible",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section className="py-16 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose BrewHaven?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're passionate about delivering the perfect cup of coffee to your doorstep
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                <feature.icon className="w-8 h-8 text-primary group-hover:animate-float" />
              </div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
