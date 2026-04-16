import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative py-20 md:py-32 px-4 bg-gradient-to-b from-primary/10 to-background">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
          Fresh Clothes, Delivered
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Professional laundry services made simple. Book online, get your clothes picked up, and enjoy fresh, perfectly cared-for garments delivered back to you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/services">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base font-semibold">
              Book Now
            </Button>
          </Link>
          <Link href="/about">
            <Button size="lg" variant="outline" className="border-2 text-base font-semibold">
              Learn More
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
