'use client'

interface WishlistItem {
  id: string
  name: string
  description?: string
  link?: string
  occasion: 'christmas' | 'birthday' | 'general'
}

interface GiftWishlistProps {
  items: WishlistItem[]
}

const occasionEmoji: Record<WishlistItem['occasion'], string> = {
  christmas: '🎄',
  birthday: '🎂',
  general: '🎁',
}

export default function GiftWishlist({ items }: GiftWishlistProps) {
  return (
    <div className="bg-white/90 rounded-2xl p-6 shadow-lg border-2 border-rodriguez-coral/30">
      <h3 className="font-display text-xl text-rodriguez-coral mb-4">🎁 Gift Wishlist</h3>
      
      {items.length === 0 ? (
        <p className="text-gray-500">Wishlist coming soon! Check back before the next celebration.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex gap-3 p-3 rounded-xl bg-gray-50 hover:bg-rodriguez-coral/5 transition-colors"
            >
              <span className="text-2xl">{occasionEmoji[item.occasion]}</span>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{item.name}</p>
                {item.description && (
                  <p className="text-sm text-gray-600">{item.description}</p>
                )}
              </div>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-lg bg-rodriguez-coral text-white text-sm font-semibold hover:bg-rodriguez-coral/90 self-center shrink-0"
                >
                  View
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
