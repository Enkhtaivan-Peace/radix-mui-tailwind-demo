import React from 'react'

function Div({ children, x, y }) {
  const style = {
      aspectRatio: x / y
  }
    return (
    <div style={style}>{ children }</div>
  )
}

export default Div