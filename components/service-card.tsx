import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ReactNode } from 'react'

interface ServiceCardProps {
  icon: ReactNode
  title: string
  description: string
  price: string
  unit: string
}

export function ServiceCard({ icon, title, description, price, unit }: ServiceCardProps) {
  return (
    <Card className="p-6 border border-border hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground mb-4">{description}</p>
      <div className="mb-4">
        <p className="text-3xl font-bold text-foreground">{price}</p>
        <p className="text-sm text-muted-foreground">{unit}</p>
      </div>
      <Link href="/auth/signup">
        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
          Get Started
        </Button>
      </Link>
    </Card>
  )
}
