'use client'
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import useAdminGlobal from 'a/app/admin/@common/adminGlobal/useAdmin';
import MuiSwitch from '../../@components/adminSwitch/MuiSwitch';
import AdminMobileMenu from '../adminMenu/AdminMobileMenu';
import AdminProfileMenu from '../adminMenu/AdminProfileMenu';
import AdminLogo from 'a/app/admin/@components/adminLogo/AdminLogo';
import AdminHamburger from 'a/app/admin/@components/adminHamburger/AdminHamburger';
import AdminSearch from 'a/app/admin/@components/adminSearch/AdminSearch';
import AdminMailIcon from 'a/app/admin/@components/adminIcons/AdminMailIcon';
import AdminMoreIcon from 'a/app/admin/@components/adminIcons/AdminMoreIcon';
import AdminUserIcon from 'a/app/admin/@components/adminIcons/AdminUserIcon';
import { AdminHeaderProvider } from './useAdminHeader';

export default function AdminHeader() {
  const { toggleTheme } = useAdminGlobal()
  return (
    <AdminHeaderProvider>
        <AppBar position="static">
            <Toolbar>
                <AdminHamburger />
                <AdminLogo />
                <AdminSearch />
                <Box sx={{ flexGrow: 1 }} />
                <MuiSwitch onChange={toggleTheme} />
                <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                    <AdminMailIcon />
                    <AdminUserIcon />
                </Box>
                <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
                    <AdminMoreIcon />
                </Box>
            </Toolbar>
        </AppBar>
        <Box sx={{ flexGrow: 1 }}>
            <AdminMobileMenu />
            <AdminProfileMenu />
        </Box>
    </AdminHeaderProvider>
  );
}