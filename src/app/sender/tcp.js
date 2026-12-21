const net = require('node:net');
import { messages } from './messages.js';
import { socketKey, handshake } from './handshake.js';
const e = document.getElementById("sendError");

/**
 * @description tcp connection to the websocket server for unencrypted stream
 * @param {Int} host
 * @param {Int} port
 * @param {Int} timeout
 */
export const tcpConnect = (host, port, path = '/', timeout = 6000) => {
    return new Promise((resolve, reject) => {
        const config = { host, port };



        const socket = net.connect(config, () => {
            const key = socketKey();
            socket.write(handshake(host, path, key));
            socket.once('data', (res) => {
                if (!res.toString().startsWith('HTTP/1.1 101')) {
                    socket.destroy();
                    e.textContent = 'Server did not upgrade the handshake.'
                    return reject(new Error('Server did not upgrade the handshake.'))
                }


                socket.setTimeout(0);
                socket.setKeepAlive(true, 20000);
                resolve(socket);
            });
        });


        socket.setTimeout(timeout);

        socket.once('timeout', () => {
            socket.destroy();
            reject(new Error(`WS connection to ${host} timed out after ${timeout / 1000} seconds`));
            e.innerText = 'Server timed out.'

        });
        socket.once('error', (err) => {
            e.textContent = messages[err.code] ?? err.message;
            reject(err);

        });
    });
}




/**
 * 
 * @param {Int} socket 
 * @param {string} packet 
 */

export const sendTcp = (socket, packet) => {

    try {
        if (socket?.writable) socket.write(packet);
    }
    catch (err) {
        e.textContent = err.message;
    }

}