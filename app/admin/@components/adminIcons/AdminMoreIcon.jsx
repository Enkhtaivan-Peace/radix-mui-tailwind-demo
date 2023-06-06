import React from 'react'
import MoreIcon from '@mui/icons-material/MoreVert';
import IconButton from '@mui/material/IconButton';
import { useAdminHeaderCtx } from 'a/app/admin/layouts/adminHeader/useAdminHeader';
function AdminMoreIcon() {
    const { mobileMenuId, handleMobileMenuOpen } = useAdminHeaderCtx()
  return (
    <IconButton
                size="large"
                aria-label="show more"
                aria-controls={mobileMenuId}
                aria-haspopup="true"
                onClick={handleMobileMenuOpen}
                color="inherit"
              >
                  <MoreIcon />
    </IconButton>
  )
}

export default AdminMoreIcon