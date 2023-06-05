'use client'
import React from 'react'
import { Menu, MenuItem } from '@mui/material'
import { useAdminHeaderCtx } from '../adminHeader/useAdminHeader';
function AdminProfileMenu() {
  const {isMenuOpen, handleMenuClose ,anchorEl} = useAdminHeaderCtx()

  const menuId = 'primary-search-account-menu';
  return (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      id={menuId}
      keepMounted
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      open={isMenuOpen}
      onClose={handleMenuClose}
    >
      <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
      <MenuItem onClick={handleMenuClose}>My account</MenuItem>
      <MenuItem onClick={handleMenuClose}>My account</MenuItem>
    </Menu>
  )
}

export default AdminProfileMenu