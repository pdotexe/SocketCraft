

/**
 * @description - clean Opcode form
 * @returns {Boolean} valid opcode usage or not
 */

export const opcodeValidator = () => 
    {
    const errorEl = document.getElementById('craftError');
    const opCodes = [0x0, 0x1, 0x2, 0x8, 0x9];

    const opCodeElement = document.getElementById('opcodeInput');
    const rawByte = opCodeElement.value.trim();
    

    if (rawByte === '' || !opCodes.includes(Number(rawByte))) {
        opCodeElement.style.border = '2px solid red';
        errorEl.textContent = 'Opcode must be 0x0, 0x1, 0x2, 0x8, or 0x9.'
        return false;
    } else {
        opCodeElement.style.border = '';
    }

   

    
  errorEl.textContent = '';

  return true;
}

/**
 * 
 * @description clean packet payload before sending oubount
 * 
 */
export const  payloadValidator = () => 
    {
    const payloadElement = document.getElementById('payloadInput');
    let rawOpCode = document.getElementById('opcodeInput').value.trim().toLowerCase();
    let opCodeVal;
    if (rawOpCode === '0xa' || rawOpCode === 'a') {
        opCodeVal = 10;
    } else {
        opCodeVal = Number(rawOpCode);
    }

    
    const finBit = document.getElementById('finBit').checked;
    const errorEl = document.getElementById('craftError');
  
    // handle 8, 9, and 10 opcode requirements
    switch(opCodeVal){
        case 8:
        case 9: 
        case 10: 
            if (!finBit){
                errorEl.textContent = 'Control packets cannot be fragmented (FIN must be checked)';
                return false;
            }
            break;
        default:
            break;
    }

    errorEl.textContent = '';
    payloadElement.style.border = '';
    return true;
}


