import Nav from '@/components/Nav'
import UpcomingEvents from '@/components/UpcomingEvents'
import GiftWishlist from '@/components/GiftWishlist'
import BirthdayCountdown from '@/components/BirthdayCountdown'
import KidPhotoSection from '@/components/KidPhotoSection'
import { KIDS } from '@/lib/kids'

// Sample data - will connect to Supabase in Phase 2
const sampleEvents = [
  {
    id: '1',
    title: "Adelyn's Ballet Recital",
    date: 'April 12, 2025',
    time: '3:00 PM',
    location: 'Dance Studio Downtown',
    type: 'other' as const,
  },
  {
    id: '2',
    title: "Adelyn's Birthday Party!",
    date: 'November 22, 2025',
    time: '1:00 PM',
    location: 'Butterfly Garden & Cafe',
    type: 'birthday' as const,
  },
]

const sampleWishlist = [
  {
    id: '1',
    name: 'Butterfly wings costume',
    description: 'Pink or purple with sparkles',
    occasion: 'birthday' as const,
  },
  {
    id: '2',
    name: 'Princess dress-up set',
    description: 'Multiple dresses for dress-up',
    occasion: 'birthday' as const,
  },
  {
    id: '3',
    name: 'Play-Doh set',
    description: 'Creative fun kit',
    occasion: 'birthday' as const,
  },
]

export default function AdelynPage() {
  const kid = KIDS.adelyn

  return (
    <>
      <Nav />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="lg:col-span-1">
            <KidPhotoSection
              name={kid.name}
              age={kid.age}
              birthday={kid.birthday}
              emoji={kid.emoji}
              gradient={kid.gradient}
            />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <BirthdayCountdown month={10} day={16} name={kid.name} />
            <UpcomingEvents events={sampleEvents} accentColor={kid.accentColor} />
          </div>

          <div className="lg:col-span-3">
            <GiftWishlist items={sampleWishlist} />
          </div>
        </div>
      </main>
    </>
  )
}
