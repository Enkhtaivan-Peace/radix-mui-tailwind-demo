/**
 * @createdBy Phill Anderson 2023/6/5
 */
import React, { createContext, useState, useContext } from "react";
export const MainGlobalContext = createContext({});

export const MainGlobalProvider = ({ children }) => {
 
  return (
    <MainGlobalContext.Provider
      value={{
       
      }}>
      {children}
    </MainGlobalContext.Provider>
  );
};

export const useMainGlobalContext = () => useContext(MainGlobalContext);
