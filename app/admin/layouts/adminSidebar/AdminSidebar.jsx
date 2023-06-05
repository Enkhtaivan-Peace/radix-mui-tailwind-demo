'use client'
import React from 'react';
import PropTypes from 'prop-types';
import AdminMobileSidebar from './AdminSidebarMobile';
import AdminDesktopSidebar from './AdminSidebarDesktop';
import { Box } from '@mui/material';

function AdminSidebar(props) {
  const { window } = props;

  return (
      <Box>
          <AdminMobileSidebar window={window} />
          <AdminDesktopSidebar />
      </Box>   
  );
}

AdminSidebar.propTypes = {
  window: PropTypes.func,
};


export default AdminSidebar;