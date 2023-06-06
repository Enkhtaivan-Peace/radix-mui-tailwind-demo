/**
 * @createdBy Phill Anderson 2022/02/27
 */
import { useGlobalContext } from 'common/global/useGlobalContext'
import React, { useCallback, useState , useRef, useEffect } from 'react'

function useScroll() {
  const scrollRef = useRef(null)
  const { setGlobalItems } = useGlobalContext()
  const [ scroll, setScroll ] = useState({
    scrollY: null,
    scrollX: null,
  })

  const handleCurrentElScroll = (e) => {
    const scrollY = e.currentTarget?.scrollTop
    const scrollX = e.currentTarget?.scrollLeft
    setScroll( ( prev ) => ( { ...prev, scrollX, scrollY } ))
  }

  const handleFullWindowScroll = () => {
    const el = window
    const scrollY = el.pageYOffset 
    const scrollX = el.pageXOffset 
    setScroll( ( prev ) => ( { ...prev, scrollX, scrollY } ))
  }

  const handleScrollIntoView  = () => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end', inline: 'nearest' })
  }

  const handleScrollIntoTop = () => {
    const el = window 
    el.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth' 
    })
  }
    return { scroll, handleFullWindowScroll, handleScrollIntoView, handleScrollIntoTop }
}

export default useScroll