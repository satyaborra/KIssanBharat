
import { NextResponse } from 'next/server';
import { MOCK_POSTS, MOCK_USERS } from '@/lib/community/data';
import { CreatePostInput, Post, User } from '@/lib/community/types';
// import { v4 as uuidv4 } from 'uuid'; // Use crypto.randomUUID() instead

// In-memory store extension (will reset on server restart)
let currentPosts = [...MOCK_POSTS];

export async function GET() {
    // Sort by newest
    const sortedPosts = [...currentPosts].sort((a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    return NextResponse.json(sortedPosts);
}

export async function POST(req: Request) {
    try {
        const body: CreatePostInput & { userId?: string } = await req.json();

        // Mock User (simulating logged in user)
        const user: User = body.userId ? MOCK_USERS[body.userId] || MOCK_USERS['u1'] : MOCK_USERS['u1'];

        const newPost: Post = {
            id: crypto.randomUUID(),
            author: user,
            content: body.content,
            cropTag: body.cropTag,
            imageUrl: body.image,
            timestamp: new Date().toISOString(),
            likes: 0,
            comments: [],
            isVerified: false
        };

        currentPosts.unshift(newPost);

        return NextResponse.json(newPost);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
    }
}
