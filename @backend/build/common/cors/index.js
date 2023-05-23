"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyCors = void 0;
const cors_1 = __importDefault(require("cors"));
function applyCors() {
    const whiteList = ["http://localhost:3000", "http://localhost:3001", "http://localhost:5000"];
    const options = {
        origin: (origin, callback) => {
            if (origin === undefined || whiteList.indexOf(origin) !== -1) {
                callback(null, true);
            }
            else {
                callback(new Error('Cors - оор хандахыг хориглосон'));
            }
        },
        allowedHeaders: "Authorization, Set-Cookie, Content-Type, Access-Control-Allow-Origin",
        methods: "GET, POST, PUT , DELETE",
        credentials: true,
    };
    return (0, cors_1.default)(options);
}
exports.applyCors = applyCors;
