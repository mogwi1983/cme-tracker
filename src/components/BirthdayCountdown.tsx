'use client'

import { useMemo } from 'react'

interface BirthdayCountdownProps {
  month: number  // 0-11 (JavaScript month index)
  day: number
  name: string
}

export default function BirthdayCountdown({ month, day, name }: BirthdayCountdownProps) {
  const { days, label } = useMemo(() => {
    const now = new Date()
    const thisYear = new Date(now.getFullYear(), month, day)
    
    if (thisYear < now) {
      const nextYear = new Date(now.getFullYear() + 1, month, day)
      const diff = Math.ceil((nextYear.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
      return { days: diff, label: 'days until birthday!' }
    }
    
    const diff = Math.ceil((thisYear.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    if (diff === 0) return { days: 0, label: "It's today! 🎂" }
    if (diff === 1) return { days: 1, label: 'day until birthday!' }
    return { days: diff, label: 'days until birthday!' }
  }, [month, day])

  return (
    <div className="bg-white/90 rounded-2xl p-6 shadow-lg border-2 border-rodriguez-mint/30">
      <h3 className="font-display text-xl text-rodriguez-mint mb-3">🎂 Birthday Countdown</h3>
      <div className="flex items-baseline gap-2">
        <span className="font-display text-4xl sm:text-5xl font-bold text-rodriguez-coral">
          {days}
        </span>
        <span className="text-gray-600">{label}</span>
      </div>
      <p className="mt-2 text-gray-500 text-sm">
        {name}&apos;s birthday is coming up! 🎈
      </p>
    </div>
  )
}
