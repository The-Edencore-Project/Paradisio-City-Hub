const canvas = document.getElementById('hubCanvas');
const ctx = canvas.getContext('2d');

let width = 0;
let height = 0;

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}
window.addEventListener('resize', resize);
resize();

let time = 0;

// A procedural Paradisio City background (PFLV Style)
function drawBackground() {
    // 1. Sky
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.5);
    skyGrad.addColorStop(0, '#1e1530');
    skyGrad.addColorStop(1, '#5b2e4b');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height * 0.5);

    // 2. Moon
    ctx.fillStyle = '#fff3d4';
    ctx.beginPath();
    ctx.arc(width * 0.8, height * 0.15, 40, 0, Math.PI * 2);
    ctx.fill();

    // 3. Hills
    ctx.fillStyle = '#2a1b38';
    ctx.beginPath();
    ctx.moveTo(0, height * 0.5);
    ctx.quadraticCurveTo(width * 0.3, height * 0.35, width * 0.6, height * 0.5);
    ctx.quadraticCurveTo(width * 0.8, height * 0.4, width, height * 0.5);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.fill();

    // 4. City Buildings (Silhouettes with glowing windows)
    ctx.fillStyle = '#120c1a';
    const buildings = [
        { x: 0.1, w: 0.1, h: 0.25 },
        { x: 0.25, w: 0.15, h: 0.35 },
        { x: 0.45, w: 0.12, h: 0.2 },
        { x: 0.6, w: 0.18, h: 0.3 }
    ];
    
    buildings.forEach(b => {
        const bx = width * b.x;
        const bw = width * b.w;
        const bh = height * b.h;
        const by = height * 0.5 - bh;
        
        ctx.fillRect(bx, by, bw, bh);
        
        // Glowing windows
        ctx.fillStyle = '#ffd166';
        for (let wx = bx + 10; wx < bx + bw - 10; wx += 15) {
            for (let wy = by + 10; wy < height * 0.5 - 10; wy += 20) {
                if (Math.random() > 0.3) { // Some windows are dark
                    ctx.fillRect(wx, wy, 6, 8);
                }
            }
        }
        ctx.fillStyle = '#120c1a'; // Reset
    });

    // 5. The Pond (Glowing)
    ctx.fillStyle = '#1a3050';
    ctx.beginPath();
    ctx.ellipse(width * 0.3, height * 0.8, width * 0.25, height * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Pond Glow
    ctx.fillStyle = 'rgba(0, 229, 255, 0.1)';
    ctx.beginPath();
    ctx.ellipse(width * 0.3, height * 0.8, width * 0.28, height * 0.12, 0, 0, Math.PI * 2);
    ctx.fill();
}

function loop(timestamp) {
    time += 0.01;
    drawBackground();
    
    // Gentle breathing effect on the scene
    // (Since the UI is HTML overlaid, we just update the canvas)
    
    requestAnimationFrame(loop);
}

requestAnimationFrame(loop);