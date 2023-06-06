'use client'
import { Box } from '@mui/material'
import React from 'react'
import { Typography } from '@mui/material'

function TypographyPage() {
  return (
    <Box padding={5}>TypographyPage

      <Typography variant='h3'>Responsive h3</Typography>
      <Typography variant='h4'>Responsive h4</Typography>
      <Typography variant='h5'>Responsive h5</Typography>
      <h1>Paragraphs: </h1>
      <Typography variant="body1">body1</Typography>
      <Typography variant='body2'>body2</Typography>
      <Typography variant='myCustomVariant'>myCustomVariant</Typography>
      <Typography variant='subtitle1'>Subtitle 1</Typography>
      <Typography variant='subtitle2'>Subtitle 2</Typography>
      <Typography variant='button'>Button text</Typography><br/>
      <Typography variant='caption'>Caption text</Typography><br/>
      <Typography variant='overline'>Overline text</Typography>
    </Box>
  )
}

export default TypographyPage