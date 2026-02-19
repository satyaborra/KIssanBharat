
"use client"

import { Comment } from '@/lib/community/types'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CheckCircle, Volume2 } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { useVoice } from '@/lib/voice/voice-context'
import { useState } from 'react'

interface CommentSectionProps {
    comments: Comment[]
}

export function CommentSection({ comments }: CommentSectionProps) {
    const { speak } = useVoice()

    if (comments.length === 0) return null

    return (
        <div className="mt-4 space-y-3 pl-4 border-l-2 border-border/50">
            {comments.map(comment => (
                <CommentItem key={comment.id} comment={comment} speak={speak} />
            ))}
        </div>
    )
}

function CommentItem({ comment, speak }: { comment: Comment, speak: (text: string) => void }) {
    const [isLiked, setIsLiked] = useState(false)
    const [likes, setLikes] = useState(comment.likes)

    return (
        <div className={`p-3 rounded-xl bg-muted/30 ${comment.isExpertReply ? 'border border-primary/20 bg-primary/5' : ''}`}>
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                        <AvatarImage src={comment.author.avatar} />
                        <AvatarFallback className="text-[10px]">{comment.author.name[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-semibold flex items-center gap-1">
                        {comment.author.name}
                        {comment.isExpertReply && <CheckCircle className="w-3 h-3 text-primary" />}
                    </span>
                    <span className="text-xs text-muted-foreground">
                        {/* Date formatting simplifed */}
                        {new Date(comment.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 text-muted-foreground"
                    onClick={() => speak(comment.content)}
                >
                    <Volume2 className="w-3 h-3" />
                </Button>
            </div>
            <p className="text-sm text-foreground/90">{comment.content}</p>
        </div>
    )
}
