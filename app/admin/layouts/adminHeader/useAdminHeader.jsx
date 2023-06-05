import React, { createContext, useState, useContext } from "react";

export const AdminHeaderContext = createContext({});

export const AdminHeaderProvider = ({ children }) => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState(null);
    
    const isMenuOpen = Boolean(anchorEl);
    const menuId = 'primary-search-account-menu';
    const mobileMenuId = 'primary-search-account-menu-mobile';
    
    const handleProfileMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };
    
    const handleMobileMenuClose = () => {
        setMobileMoreAnchorEl(null);
    };
    
    const handleMenuClose = () => {
        setAnchorEl(null);
        handleMobileMenuClose();
    };
    
    const handleMobileMenuOpen = (event) => {
        setMobileMoreAnchorEl(event.currentTarget);
    };
    
    
  return (
    <AdminHeaderContext.Provider
      value={{
        anchorEl,
        mobileMoreAnchorEl,
        handleProfileMenuOpen,
        handleMobileMenuClose,
        handleMenuClose,
        handleMobileMenuOpen,
        menuId,
        mobileMenuId,
        isMenuOpen
      }}>
      {children}
    </AdminHeaderContext.Provider>
  );
};

export const useAdminHeaderCtx = () => useContext(AdminHeaderContext);
