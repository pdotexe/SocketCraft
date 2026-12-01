import { hex, lengthField, finCheck, addFinBit, rsv, maskBit, maskBitKey, toBinary } from './bits.js';
/**
 * @description craft the packet byte by byte
 * @returns packet data
 */
export const craft = () => {

    const opcode = Number(document.getElementById('opcodeInput').value.trim());
    const payloadText = document.getElementById('payloadInput').value;
    const payload = (opcode === 0x2 || opcode === 0x8) 
    ? toBinary(payloadText) 
    : new TextEncoder().encode(payloadText);


    let byte0 = opcode | rsv();
    if(finCheck()) byte0 = addFinBit(byte0);

    

    const { key, maskedKey } = maskBitKey(payload);


    const packet = hex(byte0) + lengthField(payload.length) + Array.from(key, hex).join('') + Array.from(maskedKey, hex).join('');
    
    return toBinary(packet);
}



