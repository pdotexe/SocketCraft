const net = require('node:net');
import { arrayRemap } from './src/Crafter/bits.js'
const sendError = document.getElementById("sendError");

/**
 * @description tcp connection to the websocket server for unencrypted stream
 * @param {Int} host
 * @param {Int} port
 * @param {Int} timeout
 */
export const tcpConnect = (host, port= 80, timeout = 6000 ) =>{
    return new Promise((resolve, reject) => {
        const config = { host, port };


        const socket = net.connect(config, () => {
            socket.setTimeout(0);
            socket.setKeepAlive(true, 20000);
            resolve(socket);
        });


        socket.setTimeout(timeout);

        socket.once('timeout', () => {
            socket.destroy();
            reject(new Error(`WS connection to ${host} timed out after ${timeout / 1000} seconds`));
            sendError.innerText = 'Server timed out.'

        });
        socket.once('error', (err) => {
        reject(err);
        sendError.innerText(err.message);
    });
    });
}




/**
 * 
 * @param {Int} socket 
 * @param {string} packet 
 */

export const sendTcp = (socket, packet) => {

    const reMap = arrayRemap(packet); 
    if(!(reMap instanceof Uint8Array)) sendErr.innerText = "Bit input required";
    if(socket?.writable) socket.write(reMap);

}