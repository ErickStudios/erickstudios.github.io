
import * as gui_jiroke_suko2 from './../erickPlanetLang/langShower.js'

const weskike = new URL('weskike/', import.meta.url)

const gui_jiroke_suko = {
    drawLetter: gui_jiroke_suko2.drawLetter,
    drawText: gui_jiroke_suko2.drawText,
}
const imageCache = new Map();

function loadImage(src) {
    if (imageCache.has(src)) {
        return imageCache.get(src);
    }

    const img = new Image();

    imageCache.set(src, img);
    img.src = src;

    return img;
}

function preloadImage(src) {
    const img = loadImage(src);

    if (img.complete) {
        return img.naturalWidth > 0
            ? Promise.resolve(img)
            : Promise.reject(new Error(`No se pudo cargar: ${src}`));
    }

    return new Promise((resolve, reject) => {
        img.addEventListener('load', () => resolve(img), { once: true });

        img.addEventListener('error', () => {
            reject(new Error(`No se pudo cargar: ${src}`));
        }, { once: true });
    });
}

async function preloadImages() {
    const images = [
        './akodfes/swaf_akodfe_ziko.png',
        './okaizos/ake.png',
        './okaizos/ookrao.png',
        './okaizos/kozojiroke.png'
    ];

    await Promise.all(images.map(preloadImage));
}

// kisoni zorike'zikrizi = create variables
const akodfe_jesioxi = document.getElementById('jesioxi'); // 
const akodfe_zikrizi = akodfe_jesioxi.getContext('2d');
let activeInput = null;

const taskbarConfig = {
    iconSize: 50,
    gap: 30,
    y: 535,

};

const keyboardConfig = {
    x: 100,
    y: 300,
    keyWidth: 48,
    keyHeight: 60,
    gap: 5,

    rows: [
        ['1', '2', '3', '4', '5', '6','7','8', '9', '0'],
        ['w', 'e', 'z', 'd', 'u', 'i', 'o', 'g'],
        ['a', 'n', 'f', 'k', 'b'],
        ['akio',' ','kisoni']
    ]
};

function getKeyboardLayout() {
    const config = keyboardConfig;

    return config.rows.map((keys, row) => {
        const widths = keys.map(key => {
            if (key === 'akio') return 80;
            if (key === 'kisoni') return 110;
            return config.keyWidth;
        });

        const totalWidth =
            widths.reduce((a, b) => a + b, 0) +
            (keys.length - 1) * config.gap;

        let x = config.x + (600 - totalWidth) / 2;

        const y = config.y + 10 +
            row * (config.keyHeight + config.gap);

        return keys.map((key, i) => {
            const result = {
                key,
                x,
                y,
                width: widths[i],
                height: config.keyHeight
            };

            x += widths[i] + config.gap;

            return result;
        });
    });
}

function renderKeyboard() {
    const ctx = akodfe_zikrizi;
    const config = keyboardConfig;

    ctx.fillStyle = '#121212';
    ctx.fillRect(config.x, config.y, 600, 280);

    const layout = getKeyboardLayout();

    for (const row of layout) {
        for (const key of row) {
            const hovered =
                koriza_x >= key.x &&
                koriza_x <= key.x + key.width &&
                koriza_y >= key.y &&
                koriza_y <= key.y + key.height;

            // Fondo de la tecla
            ctx.fillStyle = hovered ? '#526d91' : '#303030';

            ctx.fillRect(
                key.x,
                key.y,
                key.width,
                key.height
            );

            // Borde
            ctx.strokeStyle = hovered ? '#a8d5ff' : '#555';
            ctx.lineWidth = 2;

            ctx.strokeRect(
                key.x,
                key.y,
                key.width,
                key.height
            );

            // Glifo centrado
            ctx.fillStyle = '#ffffff';

            const scale = Math.min(
                (key.width - 12) / (key.key.length * 22),
                (key.height - 12) / 18
            );

            const textWidth = key.key.length * 22 * scale;
            const textHeight = 18 * scale;

            const textX = key.x + (key.width - textWidth) / 2;
            const textY = key.y + (key.height - textHeight) / 2;

            gui_jiroke_suko.drawText(
                textX,
                textY,
                scale,
                key.key,
                ctx
            );
        }
    }
}
const akioke_suko = {
    sukos: [
        {
            pict: 'okaizos/ake',
            task: task1
        },
        {
            pict: 'okaizos/ookrao',
            task: ookzao
        },
        {
            pict: 'okaizos/kozojiroke',
            task: kozojiroke
        }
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

function kozojiroke() {
    gui_jiroke_suko.drawText = (x, y, pxi, txt, ctx) => {
        if (!ctx || !(ctx instanceof CanvasRenderingContext2D))
            return;
    
        let lr = [];
    
        if (Array.isArray(txt)) {
            lr = txt;
        }
        else if (typeof txt === 'string') {
            for (let chr of txt.toLowerCase()) {
                if (chr === ' ') {
                    lr.push(null);
                    continue;
                }

                lr.push(chr)
            }
        }
    
        for (let lt of lr) {
            if (lt !== null) {
                akodfe_zikrizi.font = `${22 * pxi}px monospace`;
                akodfe_zikrizi.fillText(lt, x + (pxi * 6), y + (pxi * 16))
            }
    
            x += pxi * 14;
        }
    
        return x;
    }
}

function resolveWokio(address) {
    return new URL(address.replaceAll(/\s+/g, '/'), weskike.href);
}

function ookzao() {
    let ookrao1 = new ProgramOpen('ookrao');

    class GUIElement {
        /** @type { object[] } */
        childs;
        element;
        get zikrizi() {
            return this.childs;
        }
        constructor(el, childs=ookrao1.body) {
            this.childs = childs;
            this.element = el;
        }
        gikozaoSuko(action, callback) {
            if (!('actions' in this.element)) this.element.actions = {};

            if (!Array.isArray(this.element.actions[action] ?? null))
                this.element.actions[action] = [];

            this.element.actions[action].push(callback);
        }
        kisoniEkioWokio(Wokio) {
            for (const child of this.childs) {
                if (typeof child == 'object' && 'idName' in child) {
                    if (typeof child.idName === 'string' && child.idName === Wokio) {
                        return new GUIElement(child, Array.isArray(child?.childs) ? child.childs : [])
                    }
                } 
            }
        }
    }

    let xself = {};
    xself.ake = new GUIElement(null);
    function executePage(code, api) {
        const run = new Function('ake', 'ozoki', code);
        console.log(api)
        run(api.ake, api.ozoki);
    }
    async function ozoki(url) {
        const desokiJson = new URL('desoki.json', url);
        const desokiJs = new URL('desoki.js', url);

        const [jsonResp, jsResp] = await Promise.all([
            fetch(desokiJson),
            fetch(desokiJs)
        ]);

        if (!jsonResp.ok || !jsResp.ok) {
            throw new Error('Page loading failed');
        }

        const body = await jsonResp.json();
        const code = await jsResp.text();

        ookrao1.body = body;
        xself.ake.childs = body;

        executePage(code, xself);
    }
    xself.ake.ozoki = ozoki;
    xself.ozoki = resolveWokio;

    xself.ake.ozoki(xself.ozoki('goww kwo ookzao '));

    xself.onmessage = (event) => {
        const code = event.data;

        new Function(code)();
    };

    /*
    ookrao1.body.push({
        elementType: 'text',
        letterSize: 50,
        style: {
            margin: {
                inline: [80, 10]
            },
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
        elementType: 'input',
        value: '',
        placeholder: 'ozoki...',
        focused: false,
        letterSize: 16,
        width: 400
    });
    ookrao1.body.push({
        elementType: 'text',
        letterSize: 16,
        style: {
            blockAlign: 'center'
        },
        text: 'ozoki okioziko'
    })*/

    akioke_suko.progs.push(ookrao1)
}

function renderInputElement(win, element, y) {
    const ctx = akodfe_zikrizi;

    const x = win.x + 20;
    const width = element.width;
    const height = 40;

    // Fondo
    ctx.fillStyle = '#fff';
    ctx.fillRect(x, y, width, height);

    // Borde
    ctx.strokeStyle = element.focused ? '#2684ff' : '#555';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, width, height);

    // Texto
    ctx.fillStyle = element.value ? '#222' : '#888';

    gui_jiroke_suko.drawText(x, y + 12, element.letterSize / 16,  element.value || element.placeholder, akodfe_zikrizi);

    return y + height + 15;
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

    width = width * (size * 15);
    let marginInline = [0,0]
    
    let x = win.x + 15;
    if ('style' in element) {
        let alignedStr = element.style.blockAlign;
        if ('margin' in element.style) {
            if ('inline' in element.style.margin) {
                marginInline = element.style.margin.inline;
            }
        }
        y += marginInline[0];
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
    y += marginInline[1];

    return y + element.letterSize * 1.3;
}

function renderTextElementPosition(win, element, y) {
    let size = element.letterSize / 16;
    let count = typeof element.text === 'string'
        ? element.text.length
        : element.text.reduce((total, item) => total + item[1].length, 0);

    let margin = element.style?.margin?.inline || [0, 0];

    return y + margin[0] + element.letterSize * 1.3 + margin[1];
}

function getInputAt(x, y) {
    for (const win of akioke_suko.progs) {
        let currentY = win.y + 59;

        for (const element of win.body) {
            if (element.elementType === 'input') {
                const inputX = win.x + 20;

                if (
                    x >= inputX &&
                    x <= inputX + element.width &&
                    y >= currentY &&
                    y <= currentY + 40
                ) {
                    return element;
                }

                currentY += 55;
            }
            else if (element.elementType === 'text') {
                currentY = renderTextElementPosition(win, element, currentY);
            }
        }
    }

    return null;
}

function keyboardPress(key) {
    if (!activeInput) return;

    if (key === 'akio') {
        activeInput.value = activeInput.value.slice(0, -1);
    }
    else if (key === 'kisoni') {
        if (activeInput?.actions) {
            if (activeInput.actions?.koriza) {
                let korizaActs = activeInput.actions.koriza;
                if (Array.isArray(korizaActs)) {
                    let ev = {
                        zikrizi: activeInput.value
                    }
                    for (const cb of korizaActs) {
                        cb(ev);
                    }
                }
            }
        }
        console.log('Input submitted:', activeInput.value);
    }
    else {
        activeInput.value += key;
    }
}

function renderWindowBody(win) {
    let y = win.y + 59;

    for (const element of win.body) {
        if (element.elementType === 'text') {
            y = renderTextElement(win, element, y);
        }
        else if (element.elementType === 'input') {
            y = renderInputElement(win, element, y);
        }
    }
}

function deactivateInput() {
    activeInput = null;

    for (const win of akioke_suko.progs) {
        for (const element of win.body) {
            if (element.elementType === 'input') {
                element.focused = false;
            }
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
    const img = imageCache.get(`./akodfes/${bg}.png`);

    if (img?.complete && img.naturalWidth > 0) {
        akodfe_zikrizi.drawImage(
            img,
            0,
            0,
            akodfe_jesioxi.width,
            akodfe_jesioxi.height
        );
    }
}


// sudakodfe akodfe = draw image 2
function suko_akodfe2(pict, x, y, w, h) {
    const img = imageCache.get(`./${pict}.png`);

    if (img?.complete && img.naturalWidth > 0) {
        akodfe_zikrizi.drawImage(img, x, y, w, h);
    }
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
function sudakodfe_akiokeSuko() {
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

        suko_akodfe2(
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

function update() {
    suko_akodfe('swaf_akodfe_ziko');
    akodfe_zikrizi.fillStyle = '#444'

    let da = new Date()
    gui_jiroke_suko.drawText(220,250,4, `${String(da.getHours()).padStart(2,'0')} ${String(da.getMinutes()).padStart(2,'0')}`, akodfe_zikrizi)
    gui_jiroke_suko.drawText(290,340,1, 'oka oka gui', akodfe_zikrizi)

    akodfe_zikrizi.fillStyle = '#222'

    akodfe_zikrizi.fillStyle = '#222';
    akodfe_zikrizi.fillRect(0, 510, 800, 90);

    sudakodfe_akiokeSuko();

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
    if (activeInput) renderKeyboard()

    requestAnimationFrame(render)
}

function getKeyboardKeyAt(px, py) {
    const layout = getKeyboardLayout();

    for (const row of layout) {
        for (const key of row) {
            if (
                px >= key.x &&
                px <= key.x + key.width &&
                py >= key.y &&
                py <= key.y + key.height
            ) {
                return key.key;
            }
        }
    }

    return null;
}

akodfe_jesioxi.addEventListener('click', () => {
    const input = getInputAt(koriza_x, koriza_y);

    if (input) {
        deactivateInput();

        activeInput = input;
        input.focused = true;

        return;
    }

    const key = getKeyboardKeyAt(koriza_x, koriza_y);

    if (key && activeInput) {
        keyboardPress(key);
        return;
    }

    deactivateInput();

    const task = getTaskAt(koriza_x, koriza_y);

    if (task) task.task();
});

async function main() {
    await preloadImages();
    render();
}

main().catch(console.error);