import { Socket } from "socket.io";
import { withTimeout } from "../../utils/time";
import { userValidation } from "./user.validation";

export function userSocket(io:any, socket: Socket) {
    const createUser = (payload:any, callback:Function) => {
        if(typeof callback !== 'function') {
            return socket.disconnect()
        }
        const { error, value } = userValidation.validate(payload)
        if(error) {
            return callback({ status: 'client талаас өгөгдөл нэмэхэд алдаа гарлаа', error })
        }
        callback({ status: 'Client талаас өгөгдөл амжилттай нэмлээ', value })
    }

    const readUser = (userId:number, callback:Function) => {
        console.log(userId)
    }
    socket.on('user:create', createUser)
    socket.on('user:read', readUser)
    socket.on('hey', (arg) => { console.log('front талаас илгээсэн мэдээлэл', arg) })
    socket.on('callback turshilt', (arg1, arg2, callback) => {
        console.log(arg1, arg2)
        callback({ status: 'front тал руу callback -аар явуулсан мэдээлэл. front тал дээр response обьектоор орж ирнэ' })
    })

    // backend socket талаас илгээсэн мэдээлэл
    socket.emit('hello', 'backend socket service талаас илгээсэн мэдээлэл')
    socket.emit('hello', { name: 'John' })
    socket.emit("timeout", 1, 2, withTimeout(() => { console.log("success!"); }, () => { console.log("цаг дууслаа!"); }, 10000));
    socket.on('ping', (count) => {
        console.log(`ping:`, count)
    })
    socket.once('one time', (...args) => {
        console.log(`once`, ...args)
    })
    const listener = (...args:any[]) => {
        console.log(args)
    }
    socket.on('details', listener)
    socket.off('details', listener) // сокет устгах
    socket.removeAllListeners('details')
    socket.onAny((addedNewListener, ...args: any[]) => {
        console.log(`onAny:${addedNewListener}`, args)
    })
    return {
        createUser,
        readUser
    }
}