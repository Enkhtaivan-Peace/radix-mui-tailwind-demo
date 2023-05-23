'use client'
import { useState } from "react"

function LoadMore() {
    const [ limit, setLimit ] = useState(5)
    
    async function handleLoadMore() {
      // load more - ийг арай өөрөөр хийх бхаа
        const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=10`)
        const dta = await res.json()
        setLimit( prev => prev + 5)
    }
    
  return (
    <button onClick={handleLoadMore} className=" px-5 bg-slate-200">Load more ...</button>
  )
}

export default LoadMore