import { parseOpcode } from './bits.js';

/**
 * @description - clean Opcode form
 * @returns {Boolean} valid opcode usage or not
 */

export const opcodeValidator = () => {
    const e = document.getElementById('craftError');
    const opCodes = [0x0, 0x1, 0x2, 0x8, 0x9, 0xA];

    const opCodeElement = document.getElementById('opcodeInput');
    const rawByte = opCodeElement.value.trim();


    if (rawByte === '' || !opCodes.includes(parseOpcode(rawByte))) {
        opCodeElement.style.border = '2px solid red';
        e.textContent = 'Opcode must be 0x0, 0x1, 0x2, 0x8, 0x9, or 0xA.'
        return false;
    } else {
        opCodeElement.style.border = '';
    }




    e.textContent = '';

    return true;
}

/**
 * 
 * @description check basic opcode compliance with RFC standards
 * 
 */
export const payloadValidator = () => {
    const payloadElement = document.getElementById('payloadInput');
    let rawOpCode = document.getElementById('opcodeInput').value.trim().toLowerCase();
    const opCodeVal = parseOpcode(rawOpCode);


    const finBit = document.getElementById('finBit').checked;
    const e = document.getElementById('craftError');

    // handle 8, 9, and 10 opcode requirements
    switch (opCodeVal) {
        case 8:
        case 9:
        case 10:
            if (!finBit) {
                e.textContent = 'Control packets cannot be fragmented (FIN must be checked)';
                return false;
            }
            else if (new TextEncoder().encode(payloadElement.value).length > 125) {
                e.textContent = 'Ping, Pong, and Close must be less than 125 bytes.';
            }
            break;
        default:
            break;
    }

    e.textContent = '';
    payloadElement.style.border = '';
    return true;
}


