'use client'
import { Typography } from '@mui/material'
import React from 'react'

function UsersPage() {
  return (
    <div>
        UsersPage: 
        <Typography variant='h1' sx={{ color: 'customRedColor.superLight' }}>
          custom color text
        </Typography>
        <Typography variant='h1' sx={{ color: 'customRedColor.superDark' }}>
          ene bol text
        </Typography>
    </div>
  )
}

export default UsersPage