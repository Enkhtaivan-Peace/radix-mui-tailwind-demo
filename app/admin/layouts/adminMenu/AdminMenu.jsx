'use client'
import React, { useState } from 'react'
import { Menu } from '@mui/icons-material'
import { MenuItem } from '@mui/material';
import MuiLink from '../../../../components/adminUi/MuiLink';
function AdminMenu({ items }) {
    console.log('items', items)
    const [anchorElNav, setAnchorElNav] = useState(null);
    
    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
      };
  return (
    <Menu 
        id="menu-appbar"  
        keepMounted
        transformOrigin={{
            vertical: 'top',
            horizontal: 'left',
        }}
        open={Boolean(anchorElNav)}
        onClose={handleCloseNavMenu}
        sx={{ display: { xs: 'block', md: 'none' }, }}
    >
        menu
        {
            items?.length > 0 && items.map( (menu ,idx) => (
                <MenuItem key={'menu-' + idx }>
                    <MuiLink  text={menu.text} href={menu.href} onClick={handleOpenNavMenu} />
                </MenuItem> 
            ))
        }
    </Menu>
  )
}

export default AdminMenu