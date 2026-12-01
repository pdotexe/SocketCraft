const tls = require('node:tls');

const sendErr = document.getElementById("sendError");

/**
 * 
 * @param {Int} host 
 * @param {Int} port 
 * @param {Int} timeout 
 * @param {Boolean} rejectUnauthorized
 * @returns encrypted socket connection
 */

export const tlsConnect  = (host, port = 443, timeout = 6000, rejectUnauthorized = true) => {
    return new Promise((resolve, reject) => {
    const config = { host, port, servername: host, minVersion: 'TLSv1.2', rejectUnauthorized };

    const socket = tls.connect(config, () =>{
        socket.setTimeout(0); // never trigger idle timeout ever
        socket.setKeepAlive(true, 20000); // server gets ACK packet from OS to remind presence after 20s
        resolve(socket);
    });
    


    socket.setTimeout(timeout);

    socket.once('timeout', () => {
        socket.destroy();
        reject(new Error(`WSS connection to ${host} timed out after ${timeout / 1000} seconds`));
    });
    socket.once('error', (err) => {
        reject(err);
        sendErr.innerText(err.message);
    });
    });
    
}  
/**
 * 
 * @param {Int} socket socket address
 * @param {string} packet the packet string converted back from binary to bytes
 */

export const sendTls = (socket, packet) => {
    const reMap = Uint8Array.from(packet.trim().split(/\s+/), b => parseInt(b, 2)); 
    if(!(reMap instanceof Uint8Array)) sendErr.innerText = "Improper input format.";
    if(socket?.writable) socket.write(reMap);
    
}


