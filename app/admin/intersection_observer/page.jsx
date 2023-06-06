'use client'
import useInView from 'a/common/scroll/useInView'
import React, { useState, useRef, useEffect } from 'react'

function IntersectionObserverPage() {
  const containerRef = useRef(null)
  const options = {
    root: null,
    rootMargin: "0px",
    threshold: 1.0
  }
  const { isVisible } = useInView(containerRef, options)
  

  
  useEffect(() => {
      if(typeof window !== null ) {
          const cardContainer = document.querySelector('.card-container')
          const cards = document.querySelectorAll('.card')
          const lastCard = document.querySelector('.card:last-child')
          const observer = new IntersectionObserver( entries => {
            entries.forEach(( entry ) => {
              entry.target.classList.toggle('show', entry.isIntersecting)
              if(entry.isIntersecting) observer.unobserve(entry.target)
            })
          }, {
            threshold: 0.5,
            rootMargin: '50px'
          })
          

        const lastCardObserver = new IntersectionObserver( entries => {
              const lastCardObj = entries[0]
              if(!lastCardObj.isIntersecting) return
              loadNewCards()
              lastCardObserver.unobserve(lastCardObj.target)
              lastCardObserver.observe(lastCard)
          }, {
            rootMargin: '100px'
        })

        lastCardObserver.observe(lastCard)


          cards.forEach( card => {
              observer.observe(card)
          })

        function loadNewCards() {
            for(let i = 0; i < 10; i ++) {
                const card = document.createElement("div")
                card.textContent = 'new card'
                card.classList.add('card')
                observer.observe(card)
                cardContainer.append(card)
            }
        }
      }
  },[])
  return (
    <div>
        IntersectionObserverPage
        <div className='isVisible'>{ isVisible ? 'In viewport' : 'Not in viewport' }</div>
        <div className='section'></div>
        <div className='box' ref={containerRef}> 
            Observer me you dalwk lkawdlkwl
        </div>

        <div className='card-container'>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>this is a card</div>
            <div className='card'>I am the last card</div>
        </div>
    </div>
  )
}

export default IntersectionObserverPage