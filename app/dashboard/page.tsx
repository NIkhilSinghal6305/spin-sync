'use client'

import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Plus, LogOut, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001'

interface Booking {
  id: string
  serviceName: string
  totalPrice: number
  status: string
  scheduledDate: string
  quantity: number
}

export default function DashboardPage() {
  const { user, loading, logout, getToken } = useAuth()
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [bookingsLoading, setBookingsLoading] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login')
    }
  }, [user, loading, router])

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user) return

      try {
        const token = getToken()
        if (!token) {
          toast.error('Failed to authenticate')
          return
        }

        const response = await fetch(`${API_URL}/api/bookings/${user.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          throw new Error('Failed to fetch bookings')
        }

        const data = await response.json()
        setBookings(data || [])
      } catch (error) {
        console.error('[v0] Error fetching bookings:', error)
        toast.error('Failed to load bookings')
      } finally {
        setBookingsLoading(false)
      }
    }

    fetchBookings()
  }, [user, getToken])

  const handleLogout = () => {
    logout()
    router.push('/')
    toast.success('Logged out successfully')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="animate-spin w-8 h-8" />
      </div>
    )
  }

  const statusColors: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    CONFIRMED: 'bg-blue-100 text-blue-800',
    IN_PROGRESS: 'bg-purple-100 text-purple-800',
    COMPLETED: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800',
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-foreground">
            Spin Sync
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-foreground">Hello, {user?.name || 'User'}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Welcome back!</h1>
          <p className="text-muted-foreground">
            Manage your laundry bookings and track their status
          </p>
        </div>

        {/* Book New Service Button */}
        <div className="mb-8">
          <Link href="/services">
            <Button size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="w-5 h-5" />
              Book New Service
            </Button>
          </Link>
        </div>

        {/* Bookings Section */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Your Bookings</h2>
          
          {bookingsLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="animate-spin w-8 h-8" />
            </div>
          ) : bookings.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground mb-4">
                You haven&apos;t booked any services yet
              </p>
              <Link href="/services">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Browse Services
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <Card key={booking.id} className="p-6 border border-border">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {booking.serviceName}
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Quantity</p>
                          <p className="font-medium text-foreground">{booking.quantity} kg</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Total Price</p>
                          <p className="font-medium text-foreground">${Number(booking.totalPrice).toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Scheduled Date</p>
                          <p className="font-medium text-foreground">
                            {new Date(booking.scheduledDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Status</p>
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1 ${
                              statusColors[booking.status] || 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {booking.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
