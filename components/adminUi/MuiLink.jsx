import React from 'react'
import { Typography } from '@mui/material'
function MuiLink({ text, href }) {
  return (
    <Typography
            variant="h6"
            noWrap
            component="a"
            href={href}
            sx={{
                mr: 2,
                display: { xs: 'none', md: 'flex' },
                fontFamily: 'monospace',
                fontWeight: 700,
                letterSpacing: '.3rem',
                color: 'inherit',
                textDecoration: 'none',
            }}
    >
        {text}
    </Typography>
  )
}

export default MuiLink