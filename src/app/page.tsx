import Link from 'next/link'
import Nav from '@/components/Nav'

const kids = [
  {
    name: 'Anneliese',
    age: 8,
    birthday: 'March 26',
    href: '/anneliese',
    gradient: 'bg-gradient-anneliese',
    emoji: '⚽',
    color: 'coral',
  },
  {
    name: 'Harrison',
    age: 7,
    birthday: 'September 21',
    href: '/harrison',
    gradient: 'bg-gradient-harrison',
    emoji: '🎮',
    color: 'teal',
  },
  {
    name: 'Adelyn',
    age: 5,
    birthday: 'November 16',
    href: '/adelyn',
    gradient: 'bg-gradient-adelyn',
    emoji: '🦋',
    color: 'sunny',
  },
]

export default function Home() {
  return (
    <>
      <Nav />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero Section */}
        <section className="text-center mb-12 sm:mb-16">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-rodriguez-coral via-rodriguez-mint to-rodriguez-sunny bg-clip-text text-transparent mb-4">
            Welcome to the Rodriguez Family Hub!
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Schedules, wishlists, birthday parties & more — all in one place for family! 🎉
          </p>
        </section>

        {/* Quick Links */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {kids.map((kid) => (
            <Link
              key={kid.name}
              href={kid.href}
              className={`${kid.gradient} rounded-3xl p-8 sm:p-10 text-white card-hover shadow-xl overflow-hidden relative`}
            >
              <div className="absolute top-4 right-4 text-6xl opacity-80">
                {kid.emoji}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
                {kid.name}
              </h2>
              <p className="text-white/90 text-lg">{kid.age} years old</p>
              <p className="text-white/80">🎂 {kid.birthday}</p>
              <span className="inline-block mt-6 font-semibold underline decoration-2 underline-offset-2">
                View {kid.name}&apos;s page →
              </span>
            </Link>
          ))}
        </section>

        {/* Family Info Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-rodriguez-mint/30 card-hover">
            <h3 className="font-display text-2xl text-rodriguez-mint mb-3">⚽ Soccer Schedule</h3>
            <p className="text-gray-600">
              Games, practices, and locations — find everything you need for the season!
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-rodriguez-coral/30 card-hover">
            <h3 className="font-display text-2xl text-rodriguez-coral mb-3">🎁 Gift Wishlists</h3>
            <p className="text-gray-600">
              Christmas and birthday wishlists for each kiddo — no more guessing!
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-rodriguez-sunny/30 card-hover">
            <h3 className="font-display text-2xl text-rodriguez-sunny mb-3">🎂 Birthdays & RSVP</h3>
            <p className="text-gray-600">
              Party dates, times, locations — RSVP online and never miss a celebration!
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-rodriguez-lavender/30 card-hover">
            <h3 className="font-display text-2xl text-purple-500 mb-3">💬 Questions?</h3>
            <p className="text-gray-600">
              Have a question? Ask and get answers from the family!
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p>rodriguezkids.com • Made with ❤️ for the Rodriguez family</p>
        </footer>
      </main>
    </>
  )
}
