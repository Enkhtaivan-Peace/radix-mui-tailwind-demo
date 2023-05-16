'use client'
import { Box } from '@mui/material'
import React from 'react'
function AdminContent({ children }) {
  return (
    <Box sx={{ padding: '20px' }}>
        {children}
    </Box>
  )
}
export default AdminContent