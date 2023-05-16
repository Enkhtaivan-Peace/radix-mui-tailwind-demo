'use client'
import { Container, Typography } from '@mui/material'
import React from 'react'

function AdminFooter() {
  
  return (
    <footer>
        <Container maxWidth="sm">
            <Typography variant='body1' align='center'>Your footer content here</Typography>
        </Container>
    </footer>
  )
}

export default AdminFooter