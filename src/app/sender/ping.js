const CLIENT_PING_BYTES = Buffer.from([0x89, 0x80, 0x00, 0x00, 0x00, 0x00]);

/**
 * 
 * @param {Int} socket server address
 * @returns {pingInterval} the interval to send the ping frames.
 */
export const ping = (socket) => {
    const pingInterval = setInterval(() => {
        if (socket?.writable) {
            socket.write(CLIENT_PING_BYTES);
        }
    }, 7000);

    socket.once('close', () => clearInterval(pingInterval));
    socket.once('error', (err) => {

        clearInterval(pingInterval)
        console.error(err);
    });


    return pingInterval;



}

