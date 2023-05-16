import React from 'react'
import { themeTypes } from '../style/theme/themeTypes'
import { useAdminGlobalContext } from './useAdminContext'

function useAdminGlobal() {
    const { 
        setIsShowSidebar, 
        isShowSidebar, 
        setTheme, 
        theme 
    } = useAdminGlobalContext()
    function toggleSidebar() {
        setIsShowSidebar(prev => !prev)
    }
    function toggleTheme() {
        const theTheme = theme === themeTypes.LIGHT ? themeTypes.DARK : themeTypes.LIGHT
        setTheme(theTheme)
    }
    return {
        toggleSidebar,
        isShowSidebar,
        toggleTheme
    }
}

export default useAdminGlobal