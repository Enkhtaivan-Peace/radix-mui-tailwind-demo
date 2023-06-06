/**
 * @createdBy Phill Anderson 2022/02/27
 */
import React, { useEffect, useState } from 'react'

function useWindow() {
    
    const [ browserWindow, setBrowserWindow ] = useState({
        innerWidth:null,
        innerHeight: null
    })

    function handleWindowResize() {
        setBrowserWindow((prev) => ({
            ...prev,
            innerWidth: window.innerWidth ,
            innerHeight: window.innerHeight
        }))
    }

    useEffect(() => {
        handleWindowResize()
        window.addEventListener( 'resize', handleWindowResize )
        return () => window.removeEventListener('resize', handleWindowResize)
    },[])

    return { browserWindow }
}

export default useWindow