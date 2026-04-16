import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Sparkles, Clock, Droplets, Star } from 'lucide-react'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { ServiceCard } from '@/components/service-card'
import { TestimonialSection } from '@/components/testimonials'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      
      {/* Services Section */}
      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Premium Laundry Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Choose from our range of professional laundry services tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ServiceCard
            icon={<Droplets className="w-8 h-8" />}
            title="Washing & Drying"
            description="Professional washing with premium detergents and fabric care"
            price="$2.50"
            unit="per kg"
          />
          <ServiceCard
            icon={<Sparkles className="w-8 h-8" />}
            title="Dry Cleaning"
            description="Specialized dry cleaning for delicate and formal wear"
            price="$5.00"
            unit="per piece"
          />
          <ServiceCard
            icon={<Clock className="w-8 h-8" />}
            title="Express Service"
            description="Rush service available with 24-hour turnaround"
            price="$4.50"
            unit="per kg"
          />
        </div>

        <div className="text-center mt-12">
          <Link href="/services">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              View All Services
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 px-4 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">
                Why Choose Spin Sync?
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                      <Clock className="h-6 w-6" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Quick Pickup</h3>
                    <p className="text-muted-foreground">Same-day pickup available in your area</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                      <Star className="h-6 w-6" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Premium Quality</h3>
                    <p className="text-muted-foreground">Professional care for your clothes</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                      <Sparkles className="h-6 w-6" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Transparent Pricing</h3>
                    <p className="text-muted-foreground">No hidden charges, guaranteed best rates</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <Card className="bg-muted p-8 h-80 flex items-center justify-center">
                <p className="text-center text-muted-foreground">Featured Image</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Ready to Experience Premium Laundry?
          </h2>
          <p className="text-xl mb-8 opacity-90 text-balance">
            Book your first laundry service today and enjoy fresh, clean clothes delivered to your door
          </p>
          <Link href="/auth/signup">
            <Button size="lg" variant="secondary" className="text-base font-semibold">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>

      <TestimonialSection />

      {/* Footer */}
      <footer className="border-t border-border bg-background py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4 text-foreground">Spin Sync</h3>
              <p className="text-muted-foreground">Premium laundry services at your doorstep</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Services</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">Washing</Link></li>
                <li><Link href="#" className="hover:text-foreground">Dry Cleaning</Link></li>
                <li><Link href="#" className="hover:text-foreground">Express</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">About</Link></li>
                <li><Link href="#" className="hover:text-foreground">Contact</Link></li>
                <li><Link href="#" className="hover:text-foreground">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">Privacy</Link></li>
                <li><Link href="#" className="hover:text-foreground">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Spin Sync. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
