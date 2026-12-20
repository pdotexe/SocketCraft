import * as utils from '../src/utils/handlers.js';
import * as wss from '../src/app/sender/tls.js';
import * as ws from '../src/app/sender/tcp.js';
import { ping } from '../src/app/sender/ping.js';
import { listener } from '../src/app/receiver/response.js';



document.getElementById('termClear').addEventListener('click', () => {
    document.getElementById('response').replaceChildren(); // mbappe special
});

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

const send = document.getElementById('sendBtn');
const handleClose = (sock) => {
    if (sock !== activeSocket) return;
    clearInterval(loopId);
    if (send.classList.contains('hidden')) utils.sendToggle();
}


let loopId, activeSocket;

send.addEventListener('click', async () => {

    const host = document.getElementById('hostInput').value;
    const port = document.getElementById('portInput').value;
    let path = document.getElementById('pathInput').value.trim() || '/';
    const isLooped = document.getElementById('sendMode').value === 'loop'
    const input = document.getElementById('packetInput').value.trim();
    const packetInput = utils.cleanPacketInput(input);
    const secureToggle = document.getElementById('scheme').value === 'wss';
    const websocketToggle = document.getElementById("scheme").value === 'ws';

    try {
        if (!host || !port) { document.getElementById('sendError').textContent = 'Host and port required.'; return; }
        if (!path.startsWith('/')) path = '/' + path;
        if (!packetInput.length) return;
        activeSocket?.end();



        if (secureToggle) {
            const tls = await wss.tlsConnect(host, port, path);
            activeSocket = tls;
            tls.on('close', () => handleClose(tls));
            listener(tls, utils.showFrame);
            if (isLooped) {
                utils.sendToggle();
                ping(tls);
                loopId = setInterval(() => {
                    for (const data of packetInput) {
                        wss.sendTls(tls, data);
                    }
                }, 1000);
            }
            else {
                for (const data of packetInput) {
                    wss.sendTls(tls, data);
                }
            }
        }

        else if (websocketToggle) {
            const tcp = await ws.tcpConnect(host, port, path);
            activeSocket = tcp
            tcp.on('close', () => handleClose(tcp));
            listener(tcp, utils.showFrame);

            if (isLooped) {
                utils.sendToggle();
                ping(tcp);
                loopId = setInterval(() => {
                    for (const data of packetInput) {
                        ws.sendTcp(tcp, data);
                    }
                }, 1000);
            }
            else {
                for (const data of packetInput) {
                    ws.sendTcp(tcp, data);
                }
            }



        }

    } catch (err) {
        console.error(err)
    }
});
const stop = document.getElementById('stopBtn');
stop.addEventListener('click', () => {
    clearInterval(loopId);
    activeSocket?.end();
    utils.sendToggle();
});

