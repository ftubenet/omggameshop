'use client'

import { Zap, Shield, Gamepad2, Headphones } from 'lucide-react'
import { FadeInUp } from '@/components/scroll-animations'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast Delivery',
    description: 'Instant digital downloads for games and instant shipping for physical items',
  },
  {
    icon: Shield,
    title: 'Secure & Verified',
    description: 'All products verified and guaranteed authentic with buyer protection',
  },
  {
    icon: Gamepad2,
    title: 'Huge Game Library',
    description: 'Access to thousands of games across all platforms and genres',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Dedicated customer support team available around the clock',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Why Choose OMG Game Shop
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Experience gaming at its finest with our premium selection and exceptional service
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <FadeInUp key={index} delay={index * 0.1}>
                <div className="group relative p-6 rounded-xl border border-border bg-card/50 hover:bg-card/80 transition duration-300 overflow-hidden">
                
                {/* Glow effect */}
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full group-hover:bg-primary/20 transition duration-300 blur-3xl" />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
                </div>
              </FadeInUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
