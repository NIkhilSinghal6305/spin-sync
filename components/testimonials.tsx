import { Card } from '@/components/ui/card'
import { Star } from 'lucide-react'

export function TestimonialSection() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Busy Professional',
      content: 'Spin Sync has been a game-changer for me. No more laundry stress, and my clothes come back perfectly clean and pressed.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Parent of Two',
      content: 'The convenience is unbeatable. Same-day pickup and delivery means I have more time with my family.',
      rating: 5,
    },
    {
      name: 'Emma Rodriguez',
      role: 'Fashion Designer',
      content: 'I trust Spin Sync with my delicate pieces. Their dry cleaning service is exceptional and affordable.',
      rating: 5,
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Loved by Customers
          </h2>
          <p className="text-xl text-muted-foreground">
            See what people are saying about Spin Sync
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 border border-border">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-muted-foreground mb-4 italic">
                &quot;{testimonial.content}&quot;
              </p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
