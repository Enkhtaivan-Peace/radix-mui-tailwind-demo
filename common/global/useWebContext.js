/**
 * @createdBy Phill Anderson 2023/5/16
 */
import React, { createContext, useState, useContext } from "react";
import { themeTypes } from "../style/theme/themeTypes";
export const WebGlobalContext = createContext({});

export const WebGlobalProvider = ({ children }) => {
 
  return (
    <WebGlobalContext.Provider
      value={{
       
      }}>
      {children}
    </WebGlobalContext.Provider>
  );
};

export const useWebGlobalContext = () => useContext(WebGlobalContext);
