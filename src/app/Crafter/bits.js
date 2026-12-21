

/**
 * @description parse opCode for cleaning
 * @returns {Int} number casted opcode input if applicable
 */
export const parseOpcode = (raw) => {
    raw = raw.trim().toLowerCase();
    return Number(raw.startsWith('0x') ? raw : '0x' + raw);
};
/**
 * @description check FIN bit in the byte sequence
 * @returns {Boolean} checked state
 */
export const finCheck = () => {
    const finBit = document.getElementById('finBit').checked;
    if (finBit) {
        return true;
    }
    else {
        return false;
    }
}
/**
 * 
 * @param {*} byte 
 * @description add fin BIT
 */
export const addFinBit = (byte) => byte | 0x80; // 8th bit is changed to 1 

/**
 * @description sets the client mask bit to the server
 * @returns {Int} One byte mask bit.
 */

export const maskBit = () => { return 0x80; }


const xorMask = (payload, key) => {
    return payload.map((b, i) => b ^ key[i % 4]);
}

/**
 * @param {Uint8Array} payload
 * @returns {{ key: Uint8Array, maskedKey: Uint8Array}}
 * */
export const maskBitKey = (payload) => {
    const key = new Uint8Array(4);
    window.crypto.getRandomValues(key);
    const maskedKey = xorMask(payload, key);
    return { key, maskedKey };
}

/**
 * @description - rsv byte to tag onto byte 0
 * @returns - constant 0 binary
 */
export const rsv = () => { return 0x00; }

/**
 * @description - convert hexpair packet sequence into binary data to send to server
 * @param {Int} packet - Hexpair websocket sequence
 * @returns - unsigned 8 bit integer from the written hex
 */
export const toBinary = (packet) => {
    let written = packet.replace(/\s+|0x/gi, '');
    if (written.length % 2 !== 0) written = '0' + written;
    return Uint8Array.fromHex(written);
}

/**
 * @description converts input to hex and pads 0 until length 2
 * @param {Int} n 
 */
export const hex = (n) => n.toString(16).padStart(2, '0');

/**
 * 
 * @param {Int} len packet length
 * @returns maskbit set on most significant bit, converted to base 16, then pads 2 bytes to set the max byte limit of 65,535
 */
export const lengthField = (len) => {
    const e = document.getElementById('craftError');
    if (len > 0xffff) { // 65,535 bytes 
        e.innerText = "Payload size exceeds 65,000 bytes."
        throw new Error("Payload exceeds byte limit")
    }
    if (len <= 125) {
        return hex(maskBit() | len);
    }
    return hex(maskBit() | 126) + len.toString(16).padStart(4, '0');
}

/**
 * @description remap binaryDisplay to Uint8Array for the socket to send the data in a valid format, with checks if the format is already correct beforehand.
 * @param {Int} packet the binary display
 * @returns {Uint8Array} two character chunk output array
 */
export const arrayRemap = (packet) => {
    return Uint8Array.from(
        packet.trim().split(/\s+/),
        b => {
            if (!/^[01]{8}$/.test(b)) throw new Error(`Invalid byte "${b}"`); // verify if 8 bit format.
            return parseInt(b, 2);
        }


    );
}

