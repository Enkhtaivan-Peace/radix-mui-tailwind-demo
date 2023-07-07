
import PostListClient from './PostListClient'
// import { PostProvider } from './_feature/usePostContext'

export const metadata = {
    title: 'Posts',
    description: 'A Next.js tutorial using the App Router',
}
async function PostsPage() {
    const data = await getPosts()
   
  return (
    // <PostProvider>
        <div>
            <h3>PostsPage:</h3>
            <PostListClient data={data} />
        </div>   
    // </PostProvider> 
  )
}
//ssr data fetch 
export const getPosts = async () => {
    // const res = await fetch('https://jsonplaceholder.typicode.com/posts', { cache: 'no-store', })
    const res = await fetch('https://dummyjson.com/products?limit='+ 10, {next: { tags: ['posts'] }})
    if(!res.ok) throw new Error('Failed to fetch data')
    return res.json()
}


export default PostsPage