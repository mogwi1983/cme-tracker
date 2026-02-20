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
    title: 'Soccer Game vs Thunder',
    date: 'March 15, 2025',
    time: '10:00 AM',
    location: 'Riverside Park Field 3',
    type: 'soccer' as const,
  },
  {
    id: '2',
    title: 'Practice',
    date: 'March 18, 2025',
    time: '4:30 PM',
    location: 'Community Center',
    type: 'practice' as const,
  },
  {
    id: '3',
    title: "Anneliese's Birthday Party!",
    date: 'March 29, 2025',
    time: '2:00 PM',
    location: 'Jump Zone Kids',
    type: 'birthday' as const,
  },
]

const sampleWishlist = [
  {
    id: '1',
    name: 'Nike Mercurial Soccer Cleats',
    description: 'Size 2, pink or purple',
    occasion: 'birthday' as const,
  },
  {
    id: '2',
    name: 'Soccer ball (size 4)',
    description: 'Official match ball',
    occasion: 'birthday' as const,
  },
  {
    id: '3',
    name: 'Art supplies kit',
    description: 'Markers, colored pencils, sketchbook',
    occasion: 'birthday' as const,
  },
]

export default function AnneliesePage() {
  const kid = KIDS.anneliese

  return (
    <>
      <Nav />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Photo/Info Section - spans full width on mobile, 1 col on desktop */}
          <div className="lg:col-span-1">
            <KidPhotoSection
              name={kid.name}
              age={kid.age}
              birthday={kid.birthday}
              emoji={kid.emoji}
              gradient={kid.gradient}
            />
          </div>

          {/* Birthday Countdown & Events */}
          <div className="lg:col-span-2 space-y-6">
            <BirthdayCountdown month={2} day={26} name={kid.name} />
            <UpcomingEvents events={sampleEvents} accentColor={kid.accentColor} />
          </div>

          {/* Gift Wishlist - full width */}
          <div className="lg:col-span-3">
            <GiftWishlist items={sampleWishlist} />
          </div>
        </div>
      </main>
    </>
  )
}
