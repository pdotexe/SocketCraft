const crypto = require('node:crypto');

/**
 * 
 * @returns base64 encoded 16 byte string.
 */
export const socketKey = () => crypto.randomBytes(16).toString('base64');


/**
 * 
 * @param {Int} host ip
 * @param {String} path server path
 */
export const handshake = (host, path, key) => [
    `GET ${path} HTTP/1.1`,
    `Host: ${host}`,
    'Upgrade: websocket',
    'Connection: Upgrade',
    `Sec-WebSocket-Key: ${key}`,
    'Sec-WebSocket-Version: 13',
    '',
    ''
].join('\r\n');