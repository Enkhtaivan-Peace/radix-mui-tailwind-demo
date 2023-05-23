"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userSocket = void 0;
const time_1 = require("../../utils/time");
const user_validation_1 = require("./user.validation");
function userSocket(io, socket) {
    const createUser = (payload, callback) => {
        if (typeof callback !== 'function') {
            return socket.disconnect();
        }
        const { error, value } = user_validation_1.userValidation.validate(payload);
        if (error) {
            return callback({ status: 'client талаас өгөгдөл нэмэхэд алдаа гарлаа', error });
        }
        callback({ status: 'Client талаас өгөгдөл амжилттай нэмлээ', value });
    };
    const readUser = (userId, callback) => {
        console.log(userId);
    };
    socket.on('user:create', createUser);
    socket.on('user:read', readUser);
    socket.on('hey', (arg) => { console.log('front талаас илгээсэн мэдээлэл', arg); });
    socket.on('callback turshilt', (arg1, arg2, callback) => {
        console.log(arg1, arg2);
        callback({ status: 'front тал руу callback -аар явуулсан мэдээлэл. front тал дээр response обьектоор орж ирнэ' });
    });
    // backend socket талаас илгээсэн мэдээлэл
    socket.emit('hello', 'backend socket service талаас илгээсэн мэдээлэл');
    socket.emit('hello', { name: 'John' });
    socket.emit("timeout", 1, 2, (0, time_1.withTimeout)(() => { console.log("success!"); }, () => { console.log("цаг дууслаа!"); }, 10000));
    socket.on('ping', (count) => {
        console.log(`ping:`, count);
    });
    socket.once('one time', (...args) => {
        console.log(`once`, ...args);
    });
    const listener = (...args) => {
        console.log(args);
    };
    socket.on('details', listener);
    socket.off('details', listener); // сокет устгах
    socket.removeAllListeners('details');
    socket.onAny((addedNewListener, ...args) => {
        console.log(`onAny:${addedNewListener}`, args);
    });
    return {
        createUser,
        readUser
    };
}
exports.userSocket = userSocket;
