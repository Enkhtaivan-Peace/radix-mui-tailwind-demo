"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.socketErrorReason = void 0;
function socketErrorReason(reason) {
    let reasonMessage;
    switch (reason) {
        case 'server shutting down':
            reasonMessage = 'сэрвэр унтарсан';
            break;
        case 'transport close':
            reasonMessage = 'client талаас холболт саллаа';
            break;
        case 'transport error':
            reasonMessage = 'The connection has encountered an error';
            break;
        case 'ping timeout':
            reasonMessage = 'The client did not send a PONG packet in the pingTimeout delay';
            break;
        case 'server namespace disconnect':
            reasonMessage = 'The socket was forcefully disconnected with socket.disconnect';
            break;
        case 'client namespace disconnect':
            reasonMessage = 'The client has manually disconnected the socket using socket.disconnect()';
            break;
        default: reasonMessage = 'шалтгааныг таньж чадсангүй!';
    }
    return reasonMessage;
}
exports.socketErrorReason = socketErrorReason;
