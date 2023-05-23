"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSocketService = void 0;
const socket_io_1 = require("socket.io");
const user_controller_1 = require("../../entities/user/user.controller");
const socket_error_1 = require("./socket-error");
function createSocketService(httpService) {
    const io = new socket_io_1.Server(httpService, {
        cors: {
            origin: 'http://localhost:3000',
            methods: ["GET", "POST"],
            allowedHeaders: "Authorization, Set-Cookie, Content-Type, Access-Control-Allow-Origin",
            credentials: true
        }
    });
    const onConnection = (socket) => {
        console.log(`Socket service Client талтай холбогдлоо!`);
        (0, user_controller_1.userSocket)(io, socket);
        socket.on('disconnect', (reason) => {
            let disconnectReason = (0, socket_error_1.socketErrorReason)(reason);
            console.log(disconnectReason);
        });
    };
    io.on('connection', onConnection);
}
exports.createSocketService = createSocketService;
