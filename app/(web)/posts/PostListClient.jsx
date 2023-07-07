// 'use client'
import React from 'react'
import PostListServer from './PostListServer'
import LoadMore from './LoadMore'
// import { useEffect } from 'react'
// import { usePostCtx } from './_feature/usePostContext'

async function PostListClient({ data }) {
    const posts = data.products
    // const { morePosts, setMorePosts } = usePostCtx()
    // useEffect(() => {
    //   setMorePosts(data.products)
    // },[])
  return (
    <div id='postList' className='grid grid-cols-list gap-10 '>
        <PostListServer data={posts} />
        <LoadMore /> 
    </div>
  )
}

export default PostListClient