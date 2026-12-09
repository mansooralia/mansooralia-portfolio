export type ContentRecord = {
  id: string
  title: string
  slug?: string
  content: unknown
  sortOrder: number
  isPublished: boolean
  createdAt?: unknown
  updatedAt?: unknown
}
export type Profile = {
  name: string
  headline: string
  heroStatement: string
  intro: string
  location: string
  email: string
  phone: string
  linkedin: string
  website: string
  availabilityText?: string
  showAvailability?: boolean
  profileImageUrl?: string
  resumeUrl?: string
}
export type Project = {
  id: string; title: string; slug: string; summary: string; context: string
  challenge: string; role: string; scale: string; approach: string[]
  technology?: string[]; outcome: string; isPublished: boolean; sortOrder: number
}
