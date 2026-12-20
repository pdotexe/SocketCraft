import { arrayRemap } from '/src/app/Crafter/bits.js';
/**
 * @description packet string copy function
 * @params none
 */

export const copyPacket = () => {

    const content = document.getElementById('output').textContent;
    navigator.clipboard.writeText(content);

}


/**
 * @description send button UI handling
 */

export const sendToggle = () => {


    const sendBtn = document.getElementById('sendBtn');
    const stopBtn = document.getElementById('stopBtn');

    if (!sendBtn.classList.contains('hidden')) {
        sendBtn.classList.add('hidden');
        stopBtn.classList.remove('hidden');
        stopBtn.classList.add('flex');
    } else {
        stopBtn.classList.remove('flex');
        stopBtn.classList.add('hidden');
        sendBtn.classList.remove('hidden');
    }

}
/**
 * @description toggle tailwind class
 * @
 */
export const toggleClass = () => {

    const copy = document.getElementById('copyIcon');
    const check = document.getElementById('checkIcon');

    if (!check || !copy) return;

    copy.classList.add('hidden');
    check.classList.remove('hidden');


    // clear after 2 seconds
    setTimeout(() => {

        copy.classList.remove('hidden');
        check.classList.add('hidden');

    }, 2000);




}



/**
 * @returns binary
 * @param {*} packet 
 */
export const binaryDisplay = (packet) => {

    return Array.from(packet, byte => byte.toString(2).padStart(8, '0')).join(' ');

}
/**
 * @description make multi binary packet input separated to be looped over.
 * @param {*} packet the packet input
 * @returns {Array} the separated binary inputs
 */
export const cleanPacketInput = (packets) => {
    const e = document.getElementById("sendError");
    e.textContent = '';

    const sequence = packets
        .split(',')
        .map(p => p.trim())
        .filter(p => p.length > 0);

    if (sequence.length === 0) {
        e.textContent = "At least 1 sequence required.";
        return [];
    }

    try {
        return sequence.map(arrayRemap);
    } catch (err) {
        e.textContent = err.message;
        return [];

    }
}


export const showFrame = (frame) => {
    const res = document.getElementById('response');
    const opcodes = {
        0x0: 'CONT',
        0x1: 'TEXT',
        0x2: 'BINARY',
        0x8: 'CLOSE',
        0x9: 'PING',
        0xA: 'PONG'
    };
    const row = document.createElement('div');
    const type = opcodes[frame.opcode] ?? `OP ${frame.opcode}`; // fallback to the opcode decode() caught
    const body = frame.opcode === 0x1 ? frame.payload.toString('utf8') : '';
    row.textContent = `<- ${type} ${body}`;
    res.appendChild(row);
    res.scrollTop = res.scrollHeight;
}

