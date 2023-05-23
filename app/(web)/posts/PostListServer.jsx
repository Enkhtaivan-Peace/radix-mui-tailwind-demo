import Wrapper from 'a/components/webUi/containers/Wrapper'
import DummyCard from './_feature/card/DummyCard'
import PostCard from './_feature/card/PostCard'
function PostListServer({ data }) {
    const posts = data.products
    async function handleLimit() {
        // арай дээр load more 
        'use server'        
        const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=10`)
        const dta = await res.json()
        const newDta = dta.products 
    }

  return (
    <div className='flex flex-col gap-4'>
        <div className='grid grid-cols-list gap-10'>
                {
                    posts.map( (post, idx) => (
                        // <PostCard key={'post-' + idx} {...post} />
                        <DummyCard key={'post-' + idx} {...post} />
                        ))
                    }
        </div>
       
    </div>
  )
}

export default PostListServer