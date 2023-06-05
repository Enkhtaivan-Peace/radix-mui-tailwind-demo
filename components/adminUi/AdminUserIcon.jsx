import React from 'react'
import  IconButton  from '@mui/material/IconButton'
import { AccountCircle } from '@mui/icons-material'
import { useAdminHeaderCtx } from 'a/app/admin/layouts/adminHeader/useAdminHeader'
function AdminUserIcon() {
    const { menuId, handleProfileMenuOpen } = useAdminHeaderCtx()
  return (
    <IconButton
              size="large"
              edge="end"
              aria-label="account of current user"
              aria-controls={menuId}
              aria-haspopup="true"
              onClick={handleProfileMenuOpen}
              color="inherit"
            >
              <AccountCircle />
    </IconButton>
  )
}

export default AdminUserIcon