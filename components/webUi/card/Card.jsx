import React from 'react'

function MainCard({ children }) {
  return (
    <div className='rounded-md overflow-hidden shadow-lg'>
        { children }
    </div>
  )
}
MainCard.Content = ( { children} ) => {
    return <div className='p-10'>{ children }</div>
}

export default MainCard