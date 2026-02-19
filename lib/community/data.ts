
import { Post, User } from './types'

export const MOCK_USERS: Record<string, User> = {
    'u1': { id: 'u1', name: 'Ramesh Patel', role: 'farmer', location: 'Gujarat' },
    'u2': { id: 'u2', name: 'Sita Devi', role: 'farmer', location: 'Bihar' },
    'e1': { id: 'e1', name: 'Dr. A. Kumar', role: 'expert', location: 'IARI Delhi' },
    'sys': { id: 'sys', name: 'Kisan Mitra AI', role: 'system' }
}

export const MOCK_POSTS: Post[] = [
    {
        id: 'p1',
        author: MOCK_USERS['u1'],
        cropTag: 'Tomato',
        content: 'My tomato plants have yellow leaves with black spots. What should I do? I used Neem oil but it is not working.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
        likes: 12,
        isVerified: false,
        comments: [
            {
                id: 'c1',
                postId: 'p1',
                author: MOCK_USERS['e1'],
                content: 'This looks like Early Blight. You should try a copper-based fungicide. Neem oil is good for prevention but might not cure this stage.',
                timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
                likes: 5,
                isExpertReply: true
            },
            {
                id: 'c2',
                postId: 'p1',
                author: MOCK_USERS['u2'],
                content: 'I had the same issue last year! Copper oxychloride worked for me.',
                timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
                likes: 2,
                isExpertReply: false
            }
        ]
    },
    {
        id: 'p2',
        author: MOCK_USERS['u2'],
        cropTag: 'Rice',
        content: 'Paddy harvesting starts next week! Prices in local mandi are looking good. Hope everyone has a good yield.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
        likes: 45,
        isVerified: false,
        comments: []
    }
]
