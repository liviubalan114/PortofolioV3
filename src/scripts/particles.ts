import p5 from 'p5';

class Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: p5.Color;

    constructor(p: p5) {
        this.x = p.random(p.windowWidth);
        this.y = p.random(p.windowHeight);
        this.vx = p.random(-0.5, 0.5);
        this.vy = p.random(-0.5, 0.5);
        this.size = p.random(3, 8);

        // Check if dark mode is active
        const isDark = document.documentElement.classList.contains('dark');

        // Beautiful gradient colors (purple/blue theme)
        const colors = isDark ? [
            p.color(147, 197, 253, 200),  // Light blue
            p.color(196, 181, 253, 200),  // Light purple
            p.color(251, 207, 232, 200),  // Light pink
            p.color(186, 230, 253, 200),  // Sky blue
        ] : [
            p.color(102, 126, 234, 180),  // Blue-purple
            p.color(118, 75, 162, 180),   // Deep purple
            p.color(237, 100, 166, 180),  // Pink
            p.color(165, 94, 234, 180),   // Purple
        ];
        this.color = p.random(colors);
    }

    update(p: p5, mouseX: number, mouseY: number) {
        // Move particle
        this.x += this.vx;
        this.y += this.vy;

        // React to mouse
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
            const force = (150 - dist) / 150;
            this.x -= (dx / dist) * force * 2;
            this.y -= (dy / dist) * force * 2;
        }

        // Wrap around edges
        if (this.x < 0) this.x = p.windowWidth;
        if (this.x > p.windowWidth) this.x = 0;
        if (this.y < 0) this.y = p.windowHeight;
        if (this.y > p.windowHeight) this.y = 0;
    }

    display(p: p5) {
        p.noStroke();
        p.fill(this.color);
        p.circle(this.x, this.y, this.size);
    }

    connectTo(p: p5, other: Particle) {
        const dx = other.x - this.x;
        const dy = other.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
            const isDark = document.documentElement.classList.contains('dark');
            const alpha = p.map(dist, 0, 150, 150, 0);

            if (isDark) {
                p.stroke(196, 181, 253, alpha);  // Light purple for dark mode
            } else {
                p.stroke(118, 75, 162, alpha);   // Dark purple for light mode
            }

            p.strokeWeight(1.5);
            p.line(this.x, this.y, other.x, other.y);
        }
    }
}

export function initParticles() {
    const sketch = (p: p5) => {
        let particles: Particle[] = [];

        p.setup = () => {
            const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particle-canvas');

            // Create particles
            for (let i = 0; i < 100; i++) {
                particles.push(new Particle(p));
            }
        };

        p.draw = () => {
            p.clear();

            // Update and display particles
            particles.forEach(particle => {
                particle.update(p, p.mouseX, p.mouseY);
                particle.display(p);
            });

            // Draw connections between nearby particles
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    particles[i].connectTo(p, particles[j]);
                }
            }
        };

        p.windowResized = () => {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    };

    new p5(sketch);
}
