import React from 'react'
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import useAdminGlobal from 'a/app/admin/@common/adminGlobal/useAdmin';

function AdminHamburger() {
    const { toggleSidebar } = useAdminGlobal()
  return (
    <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="open drawer"
            sx={{ mr: 2, display: { sm: 'none' } }}
            onClick={toggleSidebar}
          >
            <MenuIcon />
    </IconButton>
  )
}

export default AdminHamburger