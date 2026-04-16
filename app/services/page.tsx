'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001'

interface Service {
  id: string
  name: string
  description?: string
  category: string
  price: number
  unit: string
  estimatedTime?: number
  image?: string
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(`${API_URL}/api/services`)
        if (!response.ok) {
          throw new Error('Failed to fetch services')
        }
        const data = await response.json()
        setServices(data || [])
      } catch (error) {
        console.error('[v0] Error fetching services:', error)
        toast.error('Failed to load services')
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [])

  const categories = ['all', ...new Set(services.map(s => s.category))]
  const filteredServices = selectedCategory === 'all'
    ? services
    : services.filter(s => s.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Choose from our wide range of professional laundry services
          </p>
        </div>

        {/* Category Filter */}
        {categories.length > 1 && (
          <div className="flex flex-wrap gap-3 mb-8 justify-center">
            {categories.map(category => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className="capitalize"
              >
                {category.replace('_', ' ')}
              </Button>
            ))}
          </div>
        )}

        {/* Services Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="animate-spin w-8 h-8" />
          </div>
        ) : filteredServices.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No services available</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map(service => (
              <Card key={service.id} className="p-6 border border-border hover:shadow-lg transition-shadow">
                {service.image && (
                  <div className="mb-4 w-full h-40 bg-muted rounded-lg overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <h3 className="text-2xl font-semibold text-foreground mb-2">
                  {service.name}
                </h3>
                {service.description && (
                  <p className="text-muted-foreground mb-4 text-sm">
                    {service.description}
                  </p>
                )}
                <div className="mb-4">
                  <p className="text-3xl font-bold text-foreground">
                    ${Number(service.price).toFixed(2)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {service.unit === 'per_kg' && 'per kg'}
                    {service.unit === 'per_item' && 'per item'}
                    {service.unit === 'per_piece' && 'per piece'}
                  </p>
                </div>
                {service.estimatedTime && (
                  <p className="text-sm text-muted-foreground mb-4">
                    Est. time: {service.estimatedTime} minutes
                  </p>
                )}
                <Link href={`/services/${service.id}`}>
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Book Service
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
