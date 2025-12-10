/**
 * MARBLE BACKGROUND ANIMATION
 * Effetto marmo rosa-oro elegante con Perlin Noise realistico
 * Ottimizzato per performance mantenendo qualità visiva
 */

class MarbleBackground {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.bufferCanvas = null;
        this.bufferCtx = null;
        this.width = 0;
        this.height = 0;
        this.bufferScale = 0.5; // Riduci la risoluzione del buffer per performance
        this.time = 0;
        this.animationFrame = null;
        this.permutation = [];

        this.initPerlin();
        this.init();
    }

    // Inizializza la tabella di permutazione per Perlin Noise
    initPerlin() {
        const p = [];
        for (let i = 0; i < 256; i++) {
            p[i] = i;
        }

        // Shuffle
        for (let i = 255; i > 0; i--) {
            const n = Math.floor(Math.random() * (i + 1));
            [p[i], p[n]] = [p[n], p[i]];
        }

        // Duplica per evitare overflow
        this.permutation = [...p, ...p];
    }

    init() {
        this.createCanvas();
        this.setupCanvas();
        window.addEventListener('resize', () => this.handleResize());
        this.animate();
    }

    createCanvas() {
        // Canvas principale visualizzato
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'marble-background';
        this.canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            pointer-events: none;
            image-rendering: -webkit-optimize-contrast;
            image-rendering: crisp-edges;
        `;
        document.body.insertBefore(this.canvas, document.body.firstChild);
        this.ctx = this.canvas.getContext('2d', { alpha: false });

        // Buffer canvas per il rendering (risoluzione ridotta)
        this.bufferCanvas = document.createElement('canvas');
        this.bufferCtx = this.bufferCanvas.getContext('2d', { alpha: false });
    }

    setupCanvas() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;

        // Buffer con risoluzione ridotta
        this.bufferCanvas.width = Math.floor(this.width * this.bufferScale);
        this.bufferCanvas.height = Math.floor(this.height * this.bufferScale);
    }

    handleResize() {
        this.setupCanvas();
    }

    // Funzioni Perlin Noise
    fade(t) {
        return t * t * t * (t * (t * 6 - 15) + 10);
    }

    lerp(a, b, t) {
        return a + t * (b - a);
    }

    grad(hash, x, y) {
        const h = hash & 15;
        const u = h < 8 ? x : y;
        const v = h < 4 ? y : h === 12 || h === 14 ? x : 0;
        return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
    }

    perlin(x, y) {
        const X = Math.floor(x) & 255;
        const Y = Math.floor(y) & 255;

        x -= Math.floor(x);
        y -= Math.floor(y);

        const u = this.fade(x);
        const v = this.fade(y);

        const a = this.permutation[X] + Y;
        const aa = this.permutation[a];
        const ab = this.permutation[a + 1];
        const b = this.permutation[X + 1] + Y;
        const ba = this.permutation[b];
        const bb = this.permutation[b + 1];

        return this.lerp(
            this.lerp(
                this.grad(this.permutation[aa], x, y),
                this.grad(this.permutation[ba], x - 1, y),
                u
            ),
            this.lerp(
                this.grad(this.permutation[ab], x, y - 1),
                this.grad(this.permutation[bb], x - 1, y - 1),
                u
            ),
            v
        );
    }

    // Turbulence (noise frattale)
    turbulence(x, y, size) {
        let value = 0;
        let initialSize = size;

        while (size >= 1) {
            value += this.perlin(x / size, y / size) * size;
            size /= 2.0;
        }

        return Math.abs(value / initialSize);
    }

    // Crea pattern marmo con turbulence
    createMarblePattern(x, y, time) {
        const scale = 120;
        const xPeriod = 0.8;
        const yPeriod = 0.2;
        const turbPower = 4;
        const turbSize = 80;

        const xValue = x / scale + time * 0.015;
        const yValue = y / scale;

        const turbulenceValue = this.turbulence(
            xValue * scale,
            yValue * scale,
            turbSize
        );

        const sineValue = Math.abs(
            Math.sin(
                (xValue * xPeriod + yValue * yPeriod + turbPower * turbulenceValue) * Math.PI
            )
        );

        return sineValue;
    }

    // Converti valore in colore marmo rosa-oro
    getMarbleColor(value, x, y) {
        const goldNoise = this.perlin(x * 0.002 + this.time * 0.08, y * 0.002) * 0.5 + 0.5;

        let r, g, b;

        if (value < 0.12) {
            // Venature rosa intenso
            const t = value / 0.12;
            r = 194 + t * 60;
            g = 139 + t * 95;
            b = 160 + t * 68;
        } else if (value < 0.35) {
            // Transizione rosa medio
            const t = (value - 0.12) / 0.23;
            r = 220 + t * 24;
            g = 180 + t * 50;
            b = 198 + t * 22;
        } else if (value < 0.65) {
            // Rosa chiaro e delicato
            const t = (value - 0.35) / 0.3;
            r = 244 + t * 10;
            g = 212 + t * 37;
            b = 214 + t * 34;
        } else {
            // Base bianca con tocchi oro
            const t = (value - 0.65) / 0.35;

            if (goldNoise > 0.65) {
                // Dettagli oro
                const goldIntensity = (goldNoise - 0.65) * 2.86; // Normalizza 0-1
                r = 254 - t * 10 + goldIntensity * 30;
                g = 249 - t * 10 + goldIntensity * 20;
                b = 248 - t * 10 - goldIntensity * 15;
            } else {
                // Bianco/crema puro
                r = 254 - t * 2;
                g = 249 - t * 2;
                b = 248 - t * 2;
            }
        }

        return [Math.floor(r), Math.floor(g), Math.floor(b)];
    }

    // Rendering del background sul buffer
    renderMarbleBuffer() {
        const bufferWidth = this.bufferCanvas.width;
        const bufferHeight = this.bufferCanvas.height;
        const imageData = this.bufferCtx.createImageData(bufferWidth, bufferHeight);
        const data = imageData.data;

        // Rendering sul buffer a risoluzione ridotta
        for (let y = 0; y < bufferHeight; y++) {
            for (let x = 0; x < bufferWidth; x++) {
                const idx = (y * bufferWidth + x) * 4;

                // Scala le coordinate per il pattern
                const scaledX = x / this.bufferScale;
                const scaledY = y / this.bufferScale;

                const marbleValue = this.createMarblePattern(scaledX, scaledY, this.time);
                const [r, g, b] = this.getMarbleColor(marbleValue, scaledX, scaledY);

                data[idx] = r;
                data[idx + 1] = g;
                data[idx + 2] = b;
                data[idx + 3] = 255;
            }
        }

        this.bufferCtx.putImageData(imageData, 0, 0);
    }

    // Rendering finale
    render() {
        // Renderizza il marmo sul buffer
        this.renderMarbleBuffer();

        // Scala il buffer sul canvas principale con smoothing
        this.ctx.imageSmoothingEnabled = true;
        this.ctx.imageSmoothingQuality = 'high';
        this.ctx.drawImage(
            this.bufferCanvas,
            0, 0, this.bufferCanvas.width, this.bufferCanvas.height,
            0, 0, this.width, this.height
        );

        // Aggiungi venature dorate
        this.addGoldVeins();

        // Aggiungi glow soft
        this.addSoftGlow();
    }

    // Venature dorate animate
    addGoldVeins() {
        this.ctx.globalCompositeOperation = 'screen';
        this.ctx.globalAlpha = 0.12;

        const numVeins = 5;

        for (let i = 0; i < numVeins; i++) {
            const angle = (Math.sin(this.time * 0.15 + i) * 0.15) - 0.1;
            const yPos = ((i + 0.5) / numVeins) * this.height;

            const gradient = this.ctx.createLinearGradient(
                0, yPos - 100,
                this.width, yPos + 100
            );

            const colorStop = 0.4 + Math.sin(this.time * 0.3 + i) * 0.2;

            gradient.addColorStop(0, 'rgba(212, 175, 55, 0)');
            gradient.addColorStop(colorStop, 'rgba(212, 175, 55, 0.7)');
            gradient.addColorStop(1, 'rgba(232, 180, 166, 0)');

            this.ctx.save();
            this.ctx.translate(this.width / 2, yPos);
            this.ctx.rotate(angle);
            this.ctx.translate(-this.width / 2, -yPos);
            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(0, yPos - 100, this.width, 200);
            this.ctx.restore();
        }

        this.ctx.globalAlpha = 1;
        this.ctx.globalCompositeOperation = 'source-over';
    }

    // Glow soft
    addSoftGlow() {
        this.ctx.globalCompositeOperation = 'screen';
        this.ctx.globalAlpha = 0.06;

        const numGlows = 3;

        for (let i = 0; i < numGlows; i++) {
            const x = (Math.sin(this.time * 0.2 + i * 2.1) * 0.5 + 0.5) * this.width;
            const y = (Math.cos(this.time * 0.15 + i * 1.7) * 0.5 + 0.5) * this.height;

            const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, 450);
            gradient.addColorStop(0, 'rgba(232, 180, 166, 0.9)');
            gradient.addColorStop(0.4, 'rgba(212, 175, 55, 0.5)');
            gradient.addColorStop(1, 'rgba(244, 212, 214, 0)');

            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(0, 0, this.width, this.height);
        }

        this.ctx.globalAlpha = 1;
        this.ctx.globalCompositeOperation = 'source-over';
    }

    // Loop di animazione
    animate() {
        this.time += 0.008;
        this.render();
        this.animationFrame = requestAnimationFrame(() => this.animate());
    }

    // Pulizia
    destroy() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
    }
}

// Inizializza
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.marbleBackground = new MarbleBackground();
    });
} else {
    window.marbleBackground = new MarbleBackground();
}
