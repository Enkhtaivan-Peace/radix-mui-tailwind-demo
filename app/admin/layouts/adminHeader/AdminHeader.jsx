'use client'
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import NotificationsIcon from '@mui/icons-material/Notifications';

import useAdminGlobal from 'a/common/global/useAdminGlobal';
import MuiSwitch from 'a/components/adminUi/MuiSwitch';
import AdminMobileMenu from '../adminMenu/AdminMobileMenu';
import AdminDesktopMenu from '../adminMenu/AdminProfileMenu';
import AdminLogo from 'a/components/adminUi/AdminLogo';
import AdminHamburger from 'a/components/adminUi/AdminHamburger';
import AdminSearch from 'a/components/adminUi/AdminSearch';
import AdminMailIcon from 'a/components/adminUi/AdminMailIcon';
import AdminMoreIcon from 'a/components/adminUi/AdminMoreIcon';
import AdminUserIcon from 'a/components/adminUi/AdminUserIcon';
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
          <AdminDesktopMenu />
      </Box>
    </AdminHeaderProvider>
  );
}