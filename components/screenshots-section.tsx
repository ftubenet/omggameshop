'use client'

import { Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FadeInScale } from '@/components/scroll-animations'

const games = [
  {
    title: 'Phantom Nexus',
    rating: 4.8,
    image: '/game-1.jpg',
    badge: 'New Release',
  },
  {
    title: 'Celestial Warriors',
    rating: 4.6,
    image: '/game-2.jpg',
    badge: 'Best Seller',
  },
  {
    title: 'Quantum Realms',
    rating: 4.9,
    image: '/game-3.jpg',
    badge: 'Award Winner',
  },
  {
    title: 'Nexus Chronicles',
    rating: 4.7,
    image: '/game-4.jpg',
    badge: 'Trending',
  },
]

export function ScreenshotsSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Featured Games
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Handpicked titles from the latest releases to timeless classics
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {games.map((game, index) => (
            <FadeInScale key={index} delay={index * 0.1}>
              <div className="group relative overflow-hidden rounded-xl border border-border bg-card/50 hover:bg-card/80 transition duration-300">
              
              {/* Game Image */}
              <div
                className="w-full h-48 relative"
                style={{
                  backgroundImage: `url(${game.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition" />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-primary/90 text-white text-xs font-semibold rounded-full">
                    {game.badge}
                  </span>
                </div>
              </div>

              {/* Game Info */}
              <div className="p-4 space-y-3">
                <h3 className="text-lg font-semibold text-foreground line-clamp-2">
                  {game.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={`${
                          i < Math.floor(game.rating)
                            ? 'fill-accent text-accent'
                            : 'text-muted-foreground'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground ml-2">
                    {game.rating}
                  </span>
                </div>

                {/* Add Button */}
                <div className="flex justify-end pt-2">
                  <Button
                    variant="ghost"
                    className="text-primary hover:bg-primary/10"
                    size="sm"
                  >
                    Add
                  </Button>
                </div>
                </div>
              </div>
            </FadeInScale>
            ))}
        </div>

        <div className="text-center mt-12">
          <Button
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-3"
            size="lg"
          >
            View All Games
          </Button>
        </div>
      </div>
    </section>
  )
}
