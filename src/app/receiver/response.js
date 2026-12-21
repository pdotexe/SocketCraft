/**
 * @description listen for server response
 * @param socket - the tcp socket
 * @param {Callback} onFrame - callback
 */
export const listener = async (socket, onFrame) => {
    socket.on('data', (chunk) => {
        onFrame(decoder(chunk));
    });

}

/**
 * @description decode each frame for readable output
 * @param {Array} chunk - buffer chunk to extract binary data from
 * @returns {fin , opcode, length, payload} decoded frame.
 */
const decoder = (chunk) => {
    const fin = (chunk[0] & 0x80) != 0; // check bit 7 if FIN or not
    const opcode = chunk[0] & 0x0F; // extract last 4 bits and find frame type
    const length = chunk[1] & 0x7F; // ignores MSB which is mask bit, finding length
    const payload = chunk.subarray(2, 2 + length); // cut off 2nd byte index to read content.

    return { fin, opcode, length, payload };
}