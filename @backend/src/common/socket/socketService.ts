import { Server, Socket } from 'socket.io'
import { userSocket } from '../../entities/user/user.controller'
import { socketErrorReason } from './socket-error'
export function createSocketService(httpService: any ) {
    const io = new Server(httpService, {
        cors: {
            origin: 'http://localhost:3000',
            methods: ["GET", "POST"],
            allowedHeaders: "Authorization, Set-Cookie, Content-Type, Access-Control-Allow-Origin",
            credentials: true
        }
    })

    const onConnection = ( socket: Socket) => {
        console.log(`Socket service Client талтай холбогдлоо!`)
        userSocket(io, socket)

        socket.on('disconnect', (reason:any) => {
            let disconnectReason = socketErrorReason(reason)
            console.log(disconnectReason)
        })
    }
    io.on('connection', onConnection)
}