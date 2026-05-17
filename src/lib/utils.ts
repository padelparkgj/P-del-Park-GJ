import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatTime(time: string) {
  const [hours, minutes] = time.split(':')
  const h = parseInt(hours)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 || 12
  return `${h12}:${minutes} ${ampm}`
}

export function getLoyaltyLevel(points: number) {
  if (points >= 5000) return { level: 'platinum', label: 'Platino', color: '#E5E4E2', next: null, nextPoints: null }
  if (points >= 2000) return { level: 'gold', label: 'Oro', color: '#FFD700', next: 'Platino', nextPoints: 5000 }
  if (points >= 500) return { level: 'silver', label: 'Plata', color: '#C0C0C0', next: 'Oro', nextPoints: 2000 }
  return { level: 'bronze', label: 'Bronce', color: '#CD7F32', next: 'Plata', nextPoints: 500 }
}

export function getLoyaltyProgress(points: number) {
  if (points >= 5000) return 100
  if (points >= 2000) return Math.round(((points - 2000) / (5000 - 2000)) * 100)
  if (points >= 500) return Math.round(((points - 500) / (2000 - 500)) * 100)
  return Math.round((points / 500) * 100)
}
