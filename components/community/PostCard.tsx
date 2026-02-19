
"use client"

import { useState } from 'react'
import { Post } from '@/lib/community/types'
import { Heart, MessageCircle, Volume2, Share2, MoreHorizontal, CheckCircle } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { useVoice } from '@/lib/voice/voice-context'
import { formatDistanceToNow } from 'date-fns' // Ensure date-fns is installed or use simple formatter
import { CommentSection } from './CommentSection'
import { useLanguage } from '@/lib/i18n/language-context'

interface PostCardProps {
    post: Post
}

export function PostCard({ post }: PostCardProps) {
    const { speak } = useVoice()
    const { t } = useLanguage()
    const [isLiked, setIsLiked] = useState(false)
    const [likesCount, setLikesCount] = useState(post.likes)
    const [showComments, setShowComments] = useState(false)

    const handleLike = () => {
        setIsLiked(!isLiked)
        setLikesCount(prev => isLiked ? prev - 1 : prev + 1)
    }

    const handleListen = () => {
        speak(`${post.author.name} says: ${post.content}`)
    }

    return (
        <div className="bg-card border border-border rounded-2xl p-4 shadow-sm mb-4 animate-in fade-in slide-in-from-bottom-5 duration-500">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-primary/20">
                        <AvatarImage src={post.author.avatar} alt={post.author.name} />
                        <AvatarFallback className="bg-primary/10 text-primary font-bold">
                            {post.author.name[0]}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <div className="flex items-center gap-1">
                            <h3 className="font-bold text-foreground">{post.author.name}</h3>
                            {post.author.role === 'expert' && (
                                <CheckCircle className="w-4 h-4 text-primary fill-primary/20" />
                            )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {/* Simple date fallback if date-fns fails/not installed */}
                            {new Date(post.timestamp).toLocaleDateString()} • {post.author.location || t("farmer")}
                        </p>
                    </div>
                </div>
                <div className="flex bg-muted/50 px-2 py-1 rounded-full text-xs font-semibold text-primary">
                    {t(post.cropTag.toLowerCase()) || post.cropTag}
                </div>
            </div>

            {/* Content */}
            <p className="text-foreground text-base leading-relaxed mb-3">
                {post.content}
            </p>

            {/* Image (Optional) */}
            {post.imageUrl && (
                <div className="relative w-full h-48 mb-3 rounded-xl overflow-hidden bg-muted">
                    <img
                        src={post.imageUrl}
                        alt="Post attachment"
                        className="object-cover w-full h-full"
                    />
                </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-border/50">
                <div className="flex gap-4">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleLike}
                        className={`gap-1 px-2 rounded-full hover:bg-red-50 hover:text-red-500 ${isLiked ? 'text-red-500' : 'text-muted-foreground'}`}
                    >
                        <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                        <span>{likesCount}</span>
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowComments(!showComments)}
                        className={`gap-1 px-2 rounded-full hover:bg-primary/10 hover:text-primary ${showComments ? 'text-primary bg-primary/5' : 'text-muted-foreground'}`}
                    >
                        <MessageCircle className="w-5 h-5" />
                        <span>{post.comments.length}</span>
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleListen}
                        className="gap-1 px-2 rounded-full text-muted-foreground hover:bg-primary/10 hover:text-primary"
                    >
                        <Volume2 className="w-5 h-5" />
                        <span className="sr-only">{t("listen")}</span>
                    </Button>
                </div>

                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground">
                    <Share2 className="w-5 h-5" />
                </Button>
            </div>

            {/* AI Verification Badge (Optional) */}
            {post.isVerified && (
                <div className="mt-3 bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    {t("approvedAdvice")}
                </div>
            )}

            {/* Comments */}
            {showComments && (
                <div className="animate-in slide-in-from-top-2 fade-in duration-200">
                    {/* CommentSection component needs to be imported or defined */}
                    {/* <CommentSection comments={post.comments} /> */}
                </div>
            )}
        </div>
    )
}
