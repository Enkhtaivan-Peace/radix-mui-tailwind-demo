/**
 * @createdBy Phill Anderson 2023/5/16
 */
import React, { createContext, useState, useContext } from "react";
import { themeTypes } from "../style/theme/themeTypes";
export const AdminGlobalContext = createContext({});

export const AdminGlobalProvider = ({ children }) => {
  const [ isShowSidebar, setIsShowSidebar ] = useState(false)
  const [ theme, setTheme ] = useState(themeTypes.LIGHT)
  return (
    <AdminGlobalContext.Provider
      value={{
        isShowSidebar, 
        setIsShowSidebar,
        theme, 
        setTheme
      }}>
      {children}
    </AdminGlobalContext.Provider>
  );
};

export const useAdminGlobalContext = () => useContext(AdminGlobalContext);
