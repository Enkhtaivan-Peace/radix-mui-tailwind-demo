// 'use client'
// import { usePostCtx } from "./_feature/usePostContext"

function LoadMore() {
    // const { morePosts, setMorePosts, skip, setSkip } = usePostCtx()
    
    async function handleLoadMore() {
      'use server'
        const limit = 10;
        const res = await fetch(`https://dummyjson.com/products?limit=${limit}`, { cache: 'force-cache' })
        const extraData = await res.json()
        // setSkip( prev => prev + 5)
        // setMorePosts(extraData.products)
        // console.log('moreData', extraData)
    }
   
  return (
    <button id="moreBtn" onClick={handleLoadMore} className="px-5 bg-slate-200">Load more ...</button>
  )
}

export default LoadMore