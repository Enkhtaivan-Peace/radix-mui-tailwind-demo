/**
 * @createdBy Phill Anderson 2023/05/17
 */
import React, { createContext, useState, useContext } from "react";

const PostContext = createContext({});

const PostProvider = ({ children }) => {
  const [ activeSubpageIdx, setActiveSubpageIdx ] = useState(0)  
  return (
    <PostContext.Provider
      value={{
        activeSubpageIdx, 
        setActiveSubpageIdx,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

const useSubpageContext = () => useContext(PostContext);

export { PostContext, PostProvider, useSubpageContext };
