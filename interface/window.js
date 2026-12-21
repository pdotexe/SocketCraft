
/**
 * @description window management
 */

export const manageWindow = () => {
    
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
}