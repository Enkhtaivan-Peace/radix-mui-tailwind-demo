"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withTimeout = void 0;
const withTimeout = (onSuccess, onTimeout, timeout) => {
    let called = false;
    const timer = setTimeout(() => {
        if (called)
            return;
        called = true;
        onTimeout();
    }, timeout);
    return (...args) => {
        if (called)
            return;
        called = true;
        clearTimeout(timer);
        onSuccess.apply(this, args);
    };
};
exports.withTimeout = withTimeout;
