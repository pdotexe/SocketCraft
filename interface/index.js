import { craft } from '../src/app/Crafter/crafter.js'
import * as utils from '../src/utils/handlers.js';
import { sessionHandler } from '../src/utils/session.js'
import { opcodeValidator, payloadValidator } from '../src/app/Crafter/cleaner.js';
import { manageWindow } from './window.js';

manageWindow();
sessionHandler();

window.copyPacket = utils.copyPacket;
window.toggleClass = utils.toggleClass;

document.getElementById('Craft').addEventListener('click', () => {
    if (!opcodeValidator() || !payloadValidator()) return;
    let packet;
    try { packet = craft(); } catch (err) { document.getElementById('craftError').textContent = err.message; return; };
    document.getElementById('output').textContent = utils.binaryDisplay(packet);

});