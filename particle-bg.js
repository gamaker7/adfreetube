// Particle Background Effect using p5.js
let particles = [];
let particleCount = 50;

function setup() {
    let canvas = createCanvas(windowWidth, windowHeight);
    canvas.parent('particle-bg');
    
    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function draw() {
    clear();
    
    // Update and display particles
    for (let particle of particles) {
        particle.update();
        particle.display();
        particle.connect(particles);
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

class Particle {
    constructor() {
        this.x = random(width);
        this.y = random(height);
        this.vx = random(-0.5, 0.5);
        this.vy = random(-0.5, 0.5);
        this.size = random(2, 4);
        this.opacity = random(0.3, 0.8);
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        // Wrap around edges
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
        
        // Add subtle floating motion
        this.x += sin(frameCount * 0.01 + this.x * 0.001) * 0.2;
        this.y += cos(frameCount * 0.01 + this.y * 0.001) * 0.2;
    }
    
    display() {
        push();
        noStroke();
        fill(255, 107, 107, this.opacity * 255); // Coral color with opacity
        ellipse(this.x, this.y, this.size);
        pop();
    }
    
    connect(particles) {
        for (let other of particles) {
            let distance = dist(this.x, this.y, other.x, other.y);
            
            if (distance < 100) {
                let alpha = map(distance, 0, 100, 0.3, 0);
                stroke(255, 107, 107, alpha * 255);
                strokeWeight(0.5);
                line(this.x, this.y, other.x, other.y);
            }
        }
    }
}

// Mouse interaction - particles move away from cursor
function mouseMoved() {
    for (let particle of particles) {
        let distance = dist(mouseX, mouseY, particle.x, particle.y);
        if (distance < 100) {
            let angle = atan2(particle.y - mouseY, particle.x - mouseX);
            let force = map(distance, 0, 100, 0.5, 0);
            particle.vx += cos(angle) * force;
            particle.vy += sin(angle) * force;
        }
    }
}

// Touch interaction for mobile
function touchMoved() {
    mouseMoved();
}