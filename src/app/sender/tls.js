const tls = require('node:tls');
import { messages } from './messages.js';
import { socketKey, handshake } from './handshake.js'
const e = document.getElementById("sendError");

/**
 * 
 * @param {Int} host 
 * @param {Int} port 
 * @param {Int} timeout 
 * @param {Boolean} rejectUnauthorized
 * @returns {Promise<Boolean>} encrypted socket connection
 */

export const tlsConnect = (host, port, path = '/', timeout = 6000, rejectUnauthorized = true) => {

    return new Promise((resolve, reject) => {
        const config = {
            host,
            port,
            servername: host,
            minVersion: 'TLSv1.2',
            rejectUnauthorized
        };



        const socket = tls.connect(config, () => {
            const key = socketKey();
            socket.write(handshake(host, path, key));
            socket.once('data', (res) => {
                if (!res.toString().startsWith('HTTP/1.1 101')) {
                    socket.destroy();
                    e.textContent = 'Server did not upgrade the handshake.';
                    return reject(new Error('Server did not upgrade the handshake.'));
                }


                socket.setTimeout(0); // never trigger idle timeout ever
                socket.setKeepAlive(true, 20000); // server gets ACK packet from OS to remind presence after 20s
                resolve(socket);
            });
        });



        socket.setTimeout(timeout);

        socket.once('timeout', () => {
            socket.destroy();
            e.textContent = 'Server timed out.';
            reject(new Error(`WSS connection to ${host} timed out after ${timeout / 1000} seconds`));
        });
        socket.once('error', (err) => {
            e.textContent = messages[err.code] ?? err.message;
            reject(err);
        });


    });
}
/**
 * 
 * @param {Int} socket socket address
 * @param {string} packet the packet string converted back from binary to bytes
 */

export const sendTls = (socket, packet) => {

    try {
        if (socket?.writable) socket.write(packet);
    }
    catch (err) {
        e.textContent = err.message;
    }
}


