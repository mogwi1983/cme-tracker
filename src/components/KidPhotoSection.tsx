'use client'

interface KidPhotoSectionProps {
  name: string
  age: number
  birthday: string
  emoji: string
  gradient: string
  funFacts?: string[]
}

export default function KidPhotoSection({
  name,
  age,
  birthday,
  emoji,
  gradient,
  funFacts = [],
}: KidPhotoSectionProps) {
  const defaultFacts: Record<string, string[]> = {
    Anneliese: ['Loves soccer!', 'Favorite color: pink', 'Always ready for an adventure'],
    Harrison: ['Video game pro', 'Favorite color: blue', 'Loves building things'],
    Adelyn: ['Butterfly collector', 'Favorite color: yellow', 'Dancing queen'],
  }

  const facts = funFacts.length > 0 ? funFacts : defaultFacts[name] || []

  return (
    <div className={`${gradient} rounded-2xl p-6 sm:p-8 text-white shadow-lg overflow-hidden relative`}>
      <div className="absolute top-4 right-4 text-7xl sm:text-8xl opacity-60">
        {emoji}
      </div>
      <div className="relative z-10">
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">{name}</h2>
        <p className="text-white/90 text-lg">{age} years old</p>
        <p className="text-white/80">🎂 {birthday}</p>
        
        {facts.length > 0 && (
          <ul className="mt-4 space-y-1">
            {facts.map((fact, i) => (
              <li key={i} className="text-white/90 text-sm sm:text-base">✨ {fact}</li>
            ))}
          </ul>
        )}
        
        {/* Placeholder for photo - family can add real photos later */}
        <div className="mt-6 aspect-video bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
          <span className="text-white/60 text-sm">📷 Add a photo here!</span>
        </div>
      </div>
    </div>
  )
}
