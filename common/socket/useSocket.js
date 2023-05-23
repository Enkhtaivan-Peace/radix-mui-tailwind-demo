import { useState, useEffect } from 'react'
import io  from "socket.io-client";

function useSocket(backEndUrl) {
    let socket

    useEffect(() => {
        socket = io(backEndUrl)

        return () => {
            socket.disconnect()
        }
    },[backEndUrl])
}
export default useSocket