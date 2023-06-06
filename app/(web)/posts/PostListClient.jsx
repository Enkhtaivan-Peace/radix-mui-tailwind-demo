'use client'
import React from 'react'
import { useState } from "react"
import Wrapper from 'app/(web)/@components/containers/Wrapper'
import DummyCard from './_feature/card/DummyCard'
import PostCard from './_feature/card/PostCard'
async function PostList({ data }) {
    const posts = data.products
    const [ record, setRecord ] = useState(posts)
    const [ skip, setSkip ] = useState(5)

    // load more хэсгийг дахин бодож үзнэ үү
    // сайжруулалт хийх шаардлагатай
    async function handleLimit() {
        // суга load more 
        const theSkip = skip === 5 ? 10 : skip + 5
        const res = await fetch('https://dummyjson.com/products?limit=5&skip=' + theSkip)
        const dta = await res.json()
        const newDta = dta.products 
        setRecord(prev => [ ...prev, ...newDta ])
        setSkip(prev =>  prev + 5)
    }

   
  return (
    <div className='flex flex-col gap-4'>
        <div className='grid grid-cols-list gap-10'>
                {
                    record.map( (post, idx) => (
                        // <PostCard key={'post-' + idx} {...post} />
                        <DummyCard key={'post-' + idx} {...post} />
                        ))
                    }
        </div>
        <button onClick={handleLimit} className=" px-5 bg-slate-200">set limit</button>
    </div>
  )
}

export default PostList