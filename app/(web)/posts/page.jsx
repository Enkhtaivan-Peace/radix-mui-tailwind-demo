import Wrapper from 'a/components/webUi/containers/Wrapper'
import { cache } from 'react'
import PostCard from './_feature/card/Card'
export const metadata = {
    title: 'Posts',
    description: 'A Next.js tutorial using the App Router',
}
async function PostsPage() {
    const posts = await getPosts()
    console.log(posts)
  return (
    <div>
        PostsPage:
        <div className='grid grid-cols-list gap-10'>
            {
                posts.map( (post, idx) => (
                    <PostCard key={'post-' + idx} {...post} />
                ))
            }
        </div>
    </div>
  )
}

//ssr data fetch 
export const getPosts = cache(async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts', { cache: 'no-store' })
    if(!res.ok) throw new Error('Failed to fetch data')
    return res.json()
})

export default PostsPage