
import { symbs } from './symbs.js'

export class ErickPlanetBodyGrammer {
    constructor(soloPronum, inTextPronum) {
        this.soloPronum = soloPronum;
        this.inTextPronum = inTextPronum;
    }
}

export let langMap = {
    __lAlphabet: [
        'ee','xi','ki','bxi','iid','ae','fae','je','eii','ein','uu','ou',
        'zer','onnh','dov','ji','fouh','cik','seik','sebi','hey','nyaf'
    ],
    _formalized: [
        ['a', 'ee'],
        ['bv', 'xi'],
        ['ckq', 'ki'],
        ['zs','bxi'],
        ['d','iid'],
        ['e','ae'],
        ['f','fae'],
        ['gjhwx', 'je'],
        ['iy', 'eii'],
        ['nm', 'ein'],
        ['o', 'uu'],
        ['u', 'ou'],
        ['0', 'zer'],
        ['1', 'onnh'],
        ['2', 'dov'],
        ['3', 'ji'],
        ['4', 'fouh'],
        ['5', 'cik'],
        ['6', 'seik'],
        ['7', 'sebi'],
        ['8', 'hey'],
        ['9', 'nyaf']
    ],
    ee: new ErickPlanetBodyGrammer('e','e'),
    xi: new ErickPlanetBodyGrammer('nbi','b'),
    ki: new ErickPlanetBodyGrammer('kiy','k'),
    bxi: new ErickPlanetBodyGrammer('es','s'),
    iid: new ErickPlanetBodyGrammer('ndi','d'),
    ae: new ErickPlanetBodyGrammer('ei','i'),
    fae: new ErickPlanetBodyGrammer('auh','f'),
    je: new ErickPlanetBodyGrammer('nje','j'),
    eii: new ErickPlanetBodyGrammer('y','i'),
    ein: new ErickPlanetBodyGrammer('en','m'),
    uu: new ErickPlanetBodyGrammer('ou','uh'),
    ou: new ErickPlanetBodyGrammer('ui','u'),
    zer: new ErickPlanetBodyGrammer('zerro','0'),
    onnh: new ErickPlanetBodyGrammer('uonh','1'),
    dov: new ErickPlanetBodyGrammer('dobb','2'),
    ji: new ErickPlanetBodyGrammer('gi','3'),
    fouh: new ErickPlanetBodyGrammer('fouuh','4'),
    cik: new ErickPlanetBodyGrammer('ciij','5'),
    seik: new ErickPlanetBodyGrammer('seick','6'),
    sebi: new ErickPlanetBodyGrammer('sebiin','7') ,
    hey: new ErickPlanetBodyGrammer('jey','8'),
    nyaf: new ErickPlanetBodyGrammer('niaf','9'),
}

/** @param {number} pxi pixels size */
export function drawLetter(x, y, pxi, lt, ctx) {
    if (!(ctx instanceof CanvasRenderingContext2D))
        return;

    const w = 18;
    const h = 18;

    const index = langMap.__lAlphabet.indexOf(lt);

    if (index === -1) return;

    const symb = symbs[index];

    for (let b = 0; b < w * h; b++) {
        const px = b % w;
        const py = Math.floor(b / w);

        if (symb.charAt(b) === '1') {
            ctx.fillRect(
                x + (px * pxi),
                y + (py * pxi),
                pxi,
                pxi
            );
        }
    }
}

export function drawText(x, y, pxi, txt, ctx) {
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

            for (let formt of langMap._formalized) {
                if (formt[0].includes(chr)) {
                    lr.push(formt[1]);
                    break;
                }
            }
        }
    }

    for (let lt of lr) {
        if (lt !== null) {
            drawLetter(x, y, pxi, lt, ctx);
        }

        x += pxi * 18;
    }

    return x;
}