'use client'

interface Event {
  id: string
  title: string
  date: string
  time?: string
  location?: string
  type: 'soccer' | 'practice' | 'birthday' | 'party' | 'other'
}

interface UpcomingEventsProps {
  events: Event[]
  accentColor?: string
}

const eventEmoji: Record<Event['type'], string> = {
  soccer: '⚽',
  practice: '🏃',
  birthday: '🎂',
  party: '🎉',
  other: '📅',
}

export default function UpcomingEvents({ events }: UpcomingEventsProps) {
  return (
    <div className="bg-white/90 rounded-2xl p-6 shadow-lg border-2 border-rodriguez-mint/30">
      <h3 className="font-display text-xl text-rodriguez-mint mb-4">📅 Upcoming Events</h3>
      
      {events.length === 0 ? (
        <p className="text-gray-500">No upcoming events. Check back soon!</p>
      ) : (
        <ul className="space-y-3">
          {events.map((event) => (
            <li
              key={event.id}
              className="flex gap-3 p-3 rounded-xl bg-gray-50 hover:bg-rodriguez-mint/10 transition-colors"
            >
              <span className="text-2xl">{eventEmoji[event.type]}</span>
              <div>
                <p className="font-semibold text-gray-800">{event.title}</p>
                <p className="text-sm text-gray-600">{event.date}{event.time ? ` • ${event.time}` : ''}</p>
                {event.location && (
                  <p className="text-sm text-rodriguez-mint">📍 {event.location}</p>
                )}
              </div>
              <button className="ml-auto px-3 py-1 rounded-lg bg-rodriguez-coral text-white text-sm font-semibold hover:bg-rodriguez-coral/90 self-center">
                RSVP
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
