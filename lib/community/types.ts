
import { type LucideIcon } from 'lucide-react'

export interface User {
    id: string
    name: string
    avatar?: string
    role: 'farmer' | 'expert' | 'system'
    location?: string
}

export interface Comment {
    id: string
    postId: string
    author: User
    content: string
    timestamp: string // ISO string
    likes: number
    isExpertReply?: boolean
    audioUrl?: string // For voice comments
}

export interface Post {
    id: string
    author: User
    content: string
    cropTag: string
    timestamp: string // ISO string
    likes: number
    comments: Comment[]
    imageUrl?: string
    audioUrl?: string // For voice posts
    isVerified?: boolean // By AI or Expert
    tags?: string[]
}

export type CreatePostInput = {
    content: string
    cropTag: string
    image?: string // Base64
}
