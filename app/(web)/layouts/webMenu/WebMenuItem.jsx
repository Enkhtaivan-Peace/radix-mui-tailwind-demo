import Link from 'next/link'
import React from 'react'

function WebMenuItem(props) {
    const { text, href } = props
  return (
    <Link href={href}>{text}</Link>
  )
}

export default WebMenuItem