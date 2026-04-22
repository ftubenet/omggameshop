'use client'

import { Linkedin, Twitter, Mail } from 'lucide-react'
import { FadeInUp } from '@/components/scroll-animations'

const team = [
  {
    name: 'Alex Rivera',
    role: 'Founder & CEO',
    bio: 'Passionate gamer and tech entrepreneur with 15+ years in the industry',
    avatar: '/avatar-1.jpg',
    social: ['linkedin', 'twitter'],
  },
  {
    name: 'Jordan Chen',
    role: 'VP of Operations',
    bio: 'Expert in supply chain and logistics for gaming hardware',
    avatar: '/avatar-2.jpg',
    social: ['linkedin', 'twitter'],
  },
  {
    name: 'Sarah Martinez',
    role: 'Head of Customer Experience',
    bio: 'Committed to delivering exceptional support and service',
    avatar: '/avatar-3.jpg',
    social: ['linkedin', 'twitter'],
  },
  {
    name: 'Marcus Thompson',
    role: 'CTO',
    bio: 'Building next-gen gaming platforms and infrastructure',
    avatar: '/avatar-4.jpg',
    social: ['linkedin', 'twitter'],
  },
]

export function TeamSection() {
  return (
    <section id="team" className="py-20 px-4 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Meet Our Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Dedicated gaming professionals committed to your ultimate gaming experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <FadeInUp key={index} delay={index * 0.1}>
              <div className="group relative rounded-xl overflow-hidden border border-border bg-card/50 hover:bg-card/80 transition duration-300">
              
              {/* Avatar Background */}
              <div className="w-full h-40 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20" />

              {/* Card Content */}
              <div className="relative px-6 pb-6">
                {/* Avatar */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-24 h-24 rounded-xl border-4 border-background object-cover"
                  />
                </div>

                {/* Info */}
                <div className="text-center mt-16 space-y-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-primary">
                    {member.role}
                  </p>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {member.bio}
                  </p>
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-3 mt-4">
                  <a
                    href="#"
                    className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href="#"
                    className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition"
                    aria-label="Twitter"
                  >
                    <Twitter size={18} />
                  </a>
                  <a
                    href="#"
                    className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition"
                    aria-label="Email"
                  >
                    <Mail size={18} />
                  </a>
                </div>
                </div>
              </div>
            </FadeInUp>
            ))}
        </div>
      </div>
    </section>
  )
}
