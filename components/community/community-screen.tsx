
"use client"

import { useState, useEffect } from 'react'
import { CreatePost } from '@/components/community/CreatePost'
import { PostCard } from '@/components/community/PostCard'
import { Post } from '@/lib/community/types'
import { Loader2, Users } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-context'

export function CommunityScreen() {
    const [posts, setPosts] = useState<Post[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const { t } = useLanguage()

    const fetchPosts = async () => {
        try {
            const res = await fetch('/api/community/posts')
            if (res.ok) {
                const data = await res.json()
                setPosts(data)
            }
        } catch (e) {
            console.error(e)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchPosts()
    }, [])

    return (
        <div className="min-h-full bg-background pb-20">
            {/* Header */}
            <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
                <div className="container max-w-lg mx-auto px-4 h-16 flex items-center justify-between">
                    <h1 className="text-xl font-bold flex items-center gap-2 text-foreground">
                        <Users className="w-6 h-6 text-primary" />
                        {t("community")}
                    </h1>
                    <div className="text-xs font-semibold px-2 py-1 bg-green-100 text-green-700 rounded-full">
                        {posts.length} {t("active")}
                    </div>
                </div>
            </header>

            <main className="container max-w-lg mx-auto px-4 py-4">
                <CreatePost onPostCreated={fetchPosts} />

                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-10 gap-2">
                        <Loader2 className="w-8 h-8 text-primary animate-spin" />
                        <p className="text-sm text-muted-foreground">{t("loadingCommunity")}</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {posts.map(post => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}
