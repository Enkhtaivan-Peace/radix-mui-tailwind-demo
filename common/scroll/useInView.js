'use client'
import { useState, useRef, useEffect } from 'react'

function useInView(containerRef, options) {
    const [ isVisible, setIsVisible ] = useState(false)
 
    useEffect(() => {
        if(!containerRef || !options) {
            alert('containerRef болон options дамжуулна уу')
            return
        }
        const observer = new IntersectionObserver(entries => {
          const [ entry ] = entries
          setIsVisible(entry.isIntersecting)
        }, options)
        if(containerRef.current) {
          observer.observe(containerRef.current)
        }
        return () => {
          if(containerRef.current) observer.unobserve(containerRef.current)
        }
    },[containerRef, options])
  return {
    isVisible
  }
}

export default useInView