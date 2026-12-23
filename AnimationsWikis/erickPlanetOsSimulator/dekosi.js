
import * as gui_jiroke_suko from './../erickPlanetLang/langShower.js'

// kisoni zorike'zikrizi = create variables
const akodfe_jesioxi = document.getElementById('jesioxi'); // 
const akodfe_zikrizi = akodfe_jesioxi.getContext('2d');

const taskbarConfig = {
    iconSize: 50,
    gap: 30,
    y: 535,
};

const akioke_suko = {
    sukos: [
        {
            pict: 'okaizos/ake',
            task: task1
        },
        {
            pict: 'okaizos/ookrao',
            task: ookrao
        },
    ],
    progs: []
}

class ProgramOpen {
    constructor(title) {
        this.title = title;

        this.x = 20;
        this.y = 20;

        this.width = 760;
        this.height = 460;

        this.body = [];
    }
}

function ookrao() {
    let ookrao1 = new ProgramOpen('ookrao');
    ookrao1.body.push({
        elementType: 'text',
        letterSize: 32,
        style: {
            blockAlign: 'center'
        },
        text: [
            ['#a00', 'o'],
            ['#a60', 'o'],
            ['#a80', 'k'],
            ['#a80', 'r'],
            ['#00a', 'a'],
            ['#0a3', 'o']
        ]
    })
    ookrao1.body.push({
        elementType: 'text',
        letterSize: 16,
        style: {
            blockAlign: 'center'
        },
        text: 'oroki orioziko'
    })

    akioke_suko.progs.push(ookrao1)
}

function renderTextElement(win, element, y) {
    akodfe_zikrizi.fillStyle = '#222';
    akodfe_zikrizi.font = '16px monospace';

    let size = element.letterSize / 16;
    let width = element.text.length;
    if (Array.isArray(element.text)) {
        width = 0;
        for (let item of element.text) {
            width += item[1].length;
        }
    }

    width = width * (size * 18);
    
    let x = win.x + 15;
    if ('style' in element) {
        let alignedStr = element.style.blockAlign;
        if (alignedStr == 'center') {
            x = ((win.width - width) / 2);
        }
    }

    if (typeof element.text === 'string') {
        gui_jiroke_suko.drawText(x, y, size, element.text, akodfe_zikrizi);
    }
    else if (Array.isArray(element.text)) {
        for (let item of element.text) {
            let color = item[0];
            let text = item[1];
            akodfe_zikrizi.fillStyle = color;
            
            x = gui_jiroke_suko.drawText(x, y, size, text, akodfe_zikrizi);
        }
    }

    return y + element.letterSize * 1.3;
}

function renderWindowBody(win) {
    let y = win.y + 59
    for (const element of win.body) {
        if (element.elementType === 'text') {
            y = renderTextElement(win, element, y);
        }
    }
}

function renderWindow(win) {
    const ctx = akodfe_zikrizi;

    ctx.fillStyle = '#ccc';
    ctx.fillRect(
        win.x,
        win.y,
        win.width,
        win.height
    );

    ctx.fillStyle = '#333';
    ctx.fillRect(
        win.x,
        win.y,
        win.width,
        30
    );

    ctx.fillStyle = '#fff';
    gui_jiroke_suko.drawText(win.x + 10, win.y + 5, 1, win.title, akodfe_zikrizi);
    renderWindowBody(win);
}

function task1() {
    console.log('oka ake ErickPlanet');
}

// kisoni koriza zorike'zikrizi = create pointer variables
let koriza_x = 0;
let koriza_y = 0;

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
            reject(new Error(`No se pudo cargar: ${pict}`));
        };

        akodfe.src = `./${pict}.png`;
    });
}

// kisoni akio ekio [x1, y2] ekiako [x2, y2] / get distance data from [x1, y1] to [x2, y2]
function kisoni_akio(x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
}

function getTaskAt(x, y) {
    const { iconSize, gap, y: iconY } = taskbarConfig;
    const step = iconSize + gap;

    const totalWidth =
        akioke_suko.sukos.length * step - gap;

    const startX = (akodfe_jesioxi.width - totalWidth) / 2;

    for (let i = 0; i < akioke_suko.sukos.length; i++) {
        const iconX = startX + i * step;

        if (
            x >= iconX &&
            x <= iconX + iconSize &&
            y >= iconY &&
            y <= iconY + iconSize
        ) {
            return akioke_suko.sukos[i];
        }
    }

    return null;
}

// sudakodfe akioke Suko / draw taskbar
async function sudakodfe_akiokeSuko() {
    const { iconSize, gap, y: iconY } = taskbarConfig;

    const totalWidth =
        akioke_suko.sukos.length * (iconSize + gap) - gap;

    const startX = (akodfe_jesioxi.width - totalWidth) / 2;

    for (let i = 0; i < akioke_suko.sukos.length; i++) {
        const item = akioke_suko.sukos[i];
        const x = startX + i * (iconSize + gap);

        const hovered =
            koriza_x >= x &&
            koriza_x <= x + iconSize &&
            koriza_y >= iconY &&
            koriza_y <= iconY + iconSize;

        if (hovered) {
            akodfe_zikrizi.fillStyle = '#666';
            akodfe_zikrizi.fillRect(
                x - 5,
                iconY - 5,
                iconSize + 10,
                iconSize + 10
            );
        }

        await suko_akodfe2(
            item.pict,
            x,
            iconY,
            iconSize,
            iconSize
        );
    }
}

function renderWindows() {
    for (const win of akioke_suko.progs) {
        renderWindow(win);
    }
}

async function update() {
    await suko_akodfe('swaf_akodfe_ziko');
    akodfe_zikrizi.fillStyle = '#444'

    let da = new Date()
    gui_jiroke_suko.drawText(220,250,4, `${String(da.getHours()).padStart(2,'0')} ${String(da.getMinutes()).padStart(2,'0')}`, akodfe_zikrizi)
    gui_jiroke_suko.drawText(290,340,1, 'oka oka gui', akodfe_zikrizi)

    akodfe_zikrizi.fillStyle = '#222'

    akodfe_zikrizi.fillStyle = '#222';
    akodfe_zikrizi.fillRect(0, 510, 800, 90);

    await sudakodfe_akiokeSuko();

    renderWindows();
}

akodfe_jesioxi.addEventListener('mousemove', (event) => {
    const rect = akodfe_jesioxi.getBoundingClientRect();

    koriza_x = (event.clientX - rect.left) *
        (akodfe_jesioxi.width / rect.width);

    koriza_y = (event.clientY - rect.top) *
        (akodfe_jesioxi.height / rect.height);
});

async function render() {
    await update()
    requestAnimationFrame(render)
}

akodfe_jesioxi.addEventListener('click', () => {
    const task = getTaskAt(koriza_x, koriza_y);

    if (task) {
        task.task();
    }
});

render()