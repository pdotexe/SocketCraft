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

export const sendToggle = () =>{


    const sendBtn = document.getElementById('sendBtn');
    const stopBtn = document.getElementById('stopBtn');

    if(!sendBtn.classList.contains('hidden')){
        sendBtn.classList.add('hidden');
        stopBtn.classList.remove('hidden');
        stopBtn.classList.add('flex');
    } else {
        stopBtn.classList.remove('flex');
        stopBtn.classList.add('hidden');
        sendBtn.classList.remove('hidden')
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
    setTimeout(() =>{
        copy.classList.remove('hidden');
        check.classList.add('hidden');


    }, 2000 );


   

}



/**
 * @returns binary
 * @param {*} packet 
 */
export const binaryDisplay = (packet) =>{
     
    return Array.from(packet, byte => byte.toString(2).padStart(8, '0')).join(' ');

}
/**
 * @description make multi binary packet input separated to be looped over.
 * @param {*} packet the packet input
 * @returns {Array} the separated binary inputs
 */

/**export const cleanPacketInput = (packets) => {
    // TO DO : RETURN A LIST OF UINT8ARRAY PACKETS SEPARATED AND CLEANED 
    const err = document.getElementById("sendError");

    if(!packets.contains(",")){ 
    err.textContent = 'Binary sequences must be entered and separated by commas';
    return [];
    }

    
    const sequence = [];
    sequence.push(packets.split(","));
    if(sequence.includes(" ")) throw new Error();


    return sequence;
}
    **/