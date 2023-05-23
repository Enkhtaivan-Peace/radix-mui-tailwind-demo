import LoadMore from './LoadMore'
import PostList from './PostListClient'
import PostListServer from './PostListServer'

export const metadata = {
    title: 'Posts',
    description: 'A Next.js tutorial using the App Router',
}
async function PostsPage() {
    const data = await getPosts()
    
    
  return (
    <div>
        <h3>PostsPage:</h3>
        {/* <PostList  data={data} /> */}
        <PostListServer data ={data} />
        <LoadMore />
    </div>    
  )
}
//ssr data fetch 
export const getPosts = async () => {
    // const res = await fetch('https://jsonplaceholder.typicode.com/posts', { cache: 'no-store', })
    const res = await fetch('https://dummyjson.com/products?limit='+ 10)
    if(!res.ok) throw new Error('Failed to fetch data')
    return res.json()
}


export default PostsPage