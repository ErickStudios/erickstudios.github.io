
import * as gui_jiroke_suko from './../erickPlanetLang/langShower.js'

// kisoni zorike'zikrizi = create variables
const akodfe_jesioxi = document.getElementById('jesioxi'); // 
const akodfe_zikrizi = akodfe_jesioxi.getContext('2d');

if (!(akodfe_zikrizi instanceof CanvasRenderingContext2D)) {
    throw new Error('xji suko / dont worlk'); // dont work :(
}

// sudakodfe akodfe = draw image
function suko_akodfe(bg) {
    return new Promise((resolve, reject) => {
        const akodfe = new Image();

        akodfe.onload = () => {
            akodfe_zikrizi.drawImage(
                akodfe,
                0,
                0,
                akodfe_jesioxi.width,
                akodfe_jesioxi.height
            );

            resolve(akodfe);
        };

        akodfe.onerror = () => {
            reject(new Error(`No se pudo cargar: ${bg}`));
        };

        akodfe.src = `./akodfes/${bg}.png`;
    });
}

// sudakodfe akodfe = draw image 2
function suko_akodfe2(pict, x, y, w, h) {
    return new Promise((resolve, reject) => {
        const akodfe = new Image();

        akodfe.onload = () => {
            akodfe_zikrizi.drawImage(
                akodfe,
                x,
                y,
                w,
                h
            );

            resolve(akodfe);
        };

        akodfe.onerror = () => {
            reject(new Error(`No se pudo cargar: ${bg}`));
        };

        akodfe.src = `./${pict}.png`;
    });
}

await (async () => {
    await suko_akodfe('swaf_akodfe_ziko');
    akodfe_zikrizi.fillStyle = '#444'

    let da = new Date()
    gui_jiroke_suko.drawText(220,250,4, `${String(da.getHours()).padStart(2,'0')} ${String(da.getMinutes()).padStart(2,'0')}`, akodfe_zikrizi)
    gui_jiroke_suko.drawText(290,340,1, 'oka oka gui', akodfe_zikrizi)

    akodfe_zikrizi.fillStyle = '#222'

    akodfe_zikrizi.fillRect(0, 510, 800, 90),
    await suko_akodfe2('okaizos/ake', 375, 540, 50, 50);
})()