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
    title: 'Soccer Game - Harrison',
    date: 'March 16, 2025',
    time: '11:00 AM',
    location: 'West Side Fields',
    type: 'soccer' as const,
  },
  {
    id: '2',
    title: 'Team Practice',
    date: 'March 19, 2025',
    time: '5:00 PM',
    location: 'Riverside Park',
    type: 'practice' as const,
  },
]

const sampleWishlist = [
  {
    id: '1',
    name: 'Nintendo Switch game - Mario Kart',
    description: 'Any new Mario game',
    link: 'https://www.nintendo.com',
    occasion: 'birthday' as const,
  },
  {
    id: '2',
    name: 'LEGO Star Wars set',
    description: 'Any medium-sized set',
    occasion: 'birthday' as const,
  },
  {
    id: '3',
    name: 'Nerf Blaster',
    description: 'Mega or Elite series',
    occasion: 'birthday' as const,
  },
]

export default function HarrisonPage() {
  const kid = KIDS.harrison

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
            <BirthdayCountdown month={8} day={21} name={kid.name} />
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
