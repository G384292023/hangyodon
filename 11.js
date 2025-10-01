const canv = document.getElementById("canvas");
const ctx = canv.getContext("2d");
const lifecount = document.getElementById("lifecount");
let lifepoint = 5;

const SIZE = 75;
let mario = { x: 30, y: 750, vy: 0 };
let gravity = 1;
let keys = {};
let cameraX = 0;

let blocks = [
    { x: 1300, y: 700, w: 60, h: 10, vx: 2.5 },
];
let ground = [
    { x: 0, y: 880, w: 90, h: 90 },
    { x: 80, y: 880, w: 90, h: 90 },
    { x: 160, y: 880, w: 90, h: 90 },
    { x: 240, y: 880, w: 90, h: 90 },
    { x: 320, y: 880, w: 90, h: 90 },
    { x: 400, y: 880, w: 90, h: 90 },
    { x: 480, y: 880, w: 90, h: 90 },
    { x: 560, y: 880, w: 90, h: 90 },
    { x: 640, y: 880, w: 90, h: 90 },
    { x: 720, y: 880, w: 90, h: 90 },
    { x: 800, y: 880, w: 90, h: 90 },
    { x: 880, y: 880, w: 90, h: 90 },
    { x: 960, y: 880, w: 90, h: 90 },
    { x: 880, y: 790, w: 90, h: 90 },
    { x: 960, y: 700, w: 90, h: 90 },
    { x: 960, y: 790, w: 90, h: 90 },
    { x: 1040, y: 880, w: 90, h: 90 },
    { x: 1040, y: 700, w: 90, h: 90 },
    { x: 1040, y: 790, w: 90, h: 90 },
    { x: 1040, y: 610, w: 90, h: 90 },
    { x: 1520, y: 880, w: 90, h: 90 },
    { x: 1520, y: 610, w: 90, h: 90 },
    { x: 1520, y: 700, w: 90, h: 90 },
    { x: 1520, y: 790, w: 90, h: 90 },
    { x: 1600, y: 880, w: 90, h: 90 },
    { x: 1600, y: 700, w: 90, h: 90 },
    { x: 1600, y: 790, w: 90, h: 90 },
    { x: 1680, y: 880, w: 90, h: 90 },
    { x: 1760, y: 880, w: 90, h: 90 },
    { x: 1680, y: 790, w: 90, h: 90 },
    { x: 1840, y: 880, w: 90, h: 90 },
    { x: 1920, y: 880, w: 90, h: 90 },
    { x: 2000, y: 880, w: 90, h: 90 },
    { x: 2080, y: 880, w: 90, h: 90 },
    { x: 2160, y: 880, w: 90, h: 90 },
    { x: 2240, y: 880, w: 90, h: 90 },
    { x: 2320, y: 880, w: 90, h: 90 },
    { x: 2400, y: 880, w: 90, h: 90 },
    { x: 2520, y: 700, w: 90, h: 90 },
    { x: 2240, y: 880, w: 90, h: 90 },
    { x: 2320, y: 880, w: 90, h: 90 },
    { x: 2400, y: 880, w: 90, h: 90 },

];
const marioimg = new Image();
marioimg.src = "hangyodon.png";



document.addEventListener("keydown", e => keys[e.keyCode] = true);
document.addEventListener("keyup", e => keys[e.keyCode] = false);
let jumping = false;
let jumptime = 0;
const JUMP_BUFFER = 600;
let onground = false;
function game() {
    ctx.fillStyle = "black"
    ctx.fillRect(0, 0, canv.width, canv.height);

    onground = false;

    const groundimage = new Image();
    groundimage.src = "block.jpg";
    ground.forEach(g => {
        ctx.drawImage(groundimage, g.x - cameraX, g.y, g.w, g.h);
    });


    ctx.fillStyle = "#ddff00ff";
    blocks.forEach(b => {
        ctx.fillRect(b.x - cameraX, b.y, b.w, b.h);
    });

    const centerX = canv.width / 2 - SIZE / 2;
    if (mario.x - cameraX > centerX) {
        cameraX = mario.x - centerX;
    }

    if (keys[32] && mario.vy === 0 && !jumping) { //space
        mario.vy = -15;
        jumping = true;
        jumptime = Date.now();
    }
    mario.y += mario.vy;
    mario.vy += gravity;

    if (mario.y > ground - SIZE) {
        mario.y = ground - SIZE;
        mario.vy = 0;
        jumping = false;
    }
    ground.forEach(g => {
        if (mario.x + SIZE > g.x && mario.x < g.x + g.w &&
            mario.y + SIZE > g.y && mario.y + SIZE - mario.vy <= g.y) {
            mario.y = g.y - SIZE;
            mario.vy = 0;
            jumping = false;
            onground = true;
        }
        let mx1 = mario.x, mx2 = mario.x + SIZE;
        let my1 = mario.y, my2 = mario.y + SIZE;
        let gx1 = g.x, gx2 = g.x + g.w;
        let gy1 = g.y, gy2 = g.y + g.h;

        if (my2 > gy1 && my1 < gy2) {
            if (mx2 > gx1 && mx1 < gx1) {
                mario.x = gx1 - SIZE;
            }
            else if (mx1 < gx2 && mx2 > gx2) {
                mario.x = gx2;
            }
        }
    })
    // ブロックとの当たり判定
    blocks.forEach(b => {
        // マリオの四角
        let mx1 = mario.x, mx2 = mario.x + SIZE;
        let my1 = mario.y, my2 = mario.y + SIZE;
        // ブロックの四角
        let bx1 = b.x, bx2 = b.x + b.w;
        let by1 = b.y, by2 = b.y + b.h;

        // 横も縦も重なっているときに処理
        if (mx2 > bx1 && mx1 < bx2 && my2 > by1 && my1 < by2) {
            // 上から乗ったとき
            if (mario.vy > 0 && my2 - mario.vy <= by1) {
                mario.y = by1 - SIZE;
                mario.vy = 0;
                jumping = false;
                onground = true;
                mario.x += b.vx * 2;
            }
            // 下から頭をぶつけたとき
            else if (mario.vy < 0 && my1 - mario.vy <= by2 && my2 > by1) {
                mario.y = by2;
                mario.vy = 0;
            }
        }
        b.x += b.vx;
        if (b.x < 1220 || b.x + b.w > 1410) b.vx *= -1;
    });

    let canmoving = onground || (Date.now() - jumptime < JUMP_BUFFER);
    if (canmoving) {
        if (keys[37]) mario.x -= 5; // ←
        if (keys[39]) mario.x += 5; // →
    } else {
        if (keys[37]) mario.x -= 5; // ←
        if (keys[39]) mario.x += 5;// →
    }
    if (mario.y > canv.height) {
        mario.x = 30;
        mario.y = 750;
        mario.vy = 0;
        cameraX = 0;
        jumping = false;
        function damage() {
            lifepoint--;
            lifecount.textContent = "×　" + (lifepoint);

            if (lifepoint === 0) {
                window.location.href = "gameover.html";
            }
        }
        damage();
    }

    ctx.drawImage(marioimg, mario.x - cameraX, mario.y, SIZE, SIZE);

    requestAnimationFrame(game);
}

game();