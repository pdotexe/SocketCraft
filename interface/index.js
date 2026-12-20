import * as utils from '../src/utils/handlers.js';
import { sessionHandler } from '../src/utils/session.js';
import { craft } from '../src/app/Crafter/crafter.js'
import { opcodeValidator, payloadValidator } from '../src/app/Crafter/cleaner.js';

sessionHandler();

window.copyPacket = utils.copyPacket;
window.toggleClass = utils.toggleClass;




const win = nw.Window.get();
let isMaximized = false;

win.on('maximize', () => {
    isMaximized = true;
});

win.on('restore', () => {
    isMaximized = false;
});



document.getElementById('winMaximize').addEventListener('click', () => {
    if (isMaximized) {
        win.restore();
    } else {
        win.maximize();
    }
});
document.getElementById('winHide').addEventListener('click', () => win.minimize());
document.getElementById('winClose').addEventListener('click', () => win.close());








document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "r") {
        event.preventDefault();
        nw.Window.get().reload();
    }
});





document.getElementById('Craft').addEventListener('click', () => {
    if (!opcodeValidator() || !payloadValidator()) return;
    let packet;
    try { packet = craft(); } catch (err) { document.getElementById('craftError').textContent = err.message; return; };
    document.getElementById('output').textContent = utils.binaryDisplay(packet);

});