'use client'
import React from 'react'
import AdminHeader from 'a/app/admin/layouts/adminHeader/AdminHeader'
import AdminFooter from 'a/app/admin/layouts/adminFooter/AdminFooter'
import AdminSidebar from 'a/app/admin/layouts/adminSidebar/AdminSidebar'
import AdminContent from 'a/app/admin/layouts/AdminContent'
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@emotion/react'
import { lightTheme, darkTheme } from 'a/common/style'
import { useAdminGlobalContext } from 'a/common/global/useAdminContext'
import { themeTypes } from 'a/common/style/theme/themeTypes'
import { Box } from '@mui/material'
function Layouts({children}) {
    const { theme } = useAdminGlobalContext()
    let chosenTheme = theme === themeTypes.LIGHT ?  lightTheme : darkTheme
  return (
    <ThemeProvider theme={chosenTheme}>
        <CssBaseline />
        <AdminHeader />
        <Box sx={{ display: 'flex' }}>
            <AdminSidebar />
            <AdminContent>
                {children}
            </AdminContent>
        </Box>   
       <AdminFooter /> 
    </ThemeProvider>
  )
}

export default Layouts