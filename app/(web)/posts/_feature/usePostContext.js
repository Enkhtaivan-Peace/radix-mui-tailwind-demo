/**
 * @createdBy Phill Anderson 2023/05/17
 */
import React, { createContext, useState, useContext } from "react";

const PostContext = createContext({});

const PostProvider = ({ children }) => {
    const [ morePosts, setMorePosts ] = useState([])  
    const [ skip, setSkip ] = useState(10)
  return (
    <PostContext.Provider
      value={{
        morePosts,
        setMorePosts,
        skip, 
        setSkip
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

const usePostCtx = () => useContext(PostContext);

export { PostContext, PostProvider, usePostCtx };
