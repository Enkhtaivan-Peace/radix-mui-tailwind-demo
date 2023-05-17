import { cache } from 'react'
async function PostDetailPage(props) {
    const { params, searchParams } = props
    const post = await getPost(params.postId)
    console.log(post)
  return (
    <div>
        PostDetailPage: { post.id }
        <h3>{ post.title }</h3>
        <p>Post body: { post.body }</p>
    </div>
  )
}
//ssg data fetch
export const getPost = cache(async (id) => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts/'+ id)
    if(!res.ok) throw new Error('Failed to fetch data')
    return res.json()
})

//ssg
export async function generateStaticParams() {
    const data = await fetch('https://jsonplaceholder.typicode.com/posts')
    const posts = await data.json()
    return posts.map( post => {
        return {
            postId: post.postId
        }
    })
}
//dynamic seo 
export async function generateMetadata({params}) {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts/' + params.postId)
    const data = await res.json()
    return {
        title: data.title
    }
}

export default PostDetailPage