"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.startExpress = void 0;
async function startExpress(app, port) {
    try {
        app.listen(port, () => {
            console.log('Listening on port: ' + port);
        });
    }
    catch (error) {
        console.error(error);
        process.exit(1);
    }
}
exports.startExpress = startExpress;
