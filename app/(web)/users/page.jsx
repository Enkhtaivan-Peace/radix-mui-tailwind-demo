'use client'
import useSocket from 'a/common/socket/useSocket'
import React from 'react'
import { useState } from 'react'

function UsersPage() {
    useSocket('http://localhost:8000')
    const [] = useState
  return (
    <div>UsersPage</div>
  )
}

export default UsersPage