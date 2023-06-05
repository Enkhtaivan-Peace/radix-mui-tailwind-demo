'use client'
import React from 'react'
import Hello from 'a/components/webUi/hello'
import { Typography } from '@mui/material'
function AdminLandingPage() {
  return (
    <div>
      <h2>Admin home page</h2>
      <h1>Header texts: </h1>
      <Typography variant='h3'>Responsive h3</Typography>
      <Typography variant='h4'>Responsive h4</Typography>
      <Typography variant='h5'>Responsive h5</Typography>
      <h1>Paragraphs: </h1>
      <Typography variant="body1">Responsive h5</Typography>
      <Typography variant='body2'>Responsive h5</Typography>
      <Typography variant='myCustomVariant'>Responsive h5</Typography>
      <Typography variant='subtitle1'>Subtitle 1</Typography>
      <Typography variant='subtitle2'>Subtitle 2</Typography>
      <Typography variant='button'>Button text</Typography><br/>
      <Typography variant='caption'>Caption text</Typography><br/>
      <Typography variant='overline'>Overline text</Typography>

      <Hello />
    </div>
  )
}

export default AdminLandingPage