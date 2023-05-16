'use client'
import React, { useState, useCallback } from 'react'
import InboxIcon from '@mui/icons-material/MoveToInbox';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import MailIcon from '@mui/icons-material/Mail';
import { styled } from '@mui/material/styles';
import { adminMenus } from 'a/lib/menus';
import { useRouter } from 'next/navigation';
function AdminDesktopSidebar() {
    const menu = Object.values(adminMenus)
    const [selectedIndex, setSelectedIndex] = useState(1);
    const router = useRouter()

    const handleListItemClick = (event, index, href) => {
      setSelectedIndex(index);
      router?.push(href)
    };

  return (
    <AdminDesktopSidebarStyle>
        <List>
            {menu.map((adminMenu, index) => (
                <ListItem key={adminMenu.text} disablePadding>
                    <ListItemButton 
                        selected={ selectedIndex === index + 1 } 
                        onClick={(e) => handleListItemClick(e, index + 1, adminMenu.href)}
                    >
                        <ListItemIcon>
                            {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                        </ListItemIcon>
                        <ListItemText primary={adminMenu.text} />
                    </ListItemButton>
                </ListItem>
            ))}
        </List>
    </AdminDesktopSidebarStyle>
  )
}

const AdminDesktopSidebarStyle = styled('div')(({ theme }) => ({
    position: 'relative',
    display: 'none',
    [theme.breakpoints.up('sm')]: {
      display: 'block'
    },
}));

export default AdminDesktopSidebar