document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Background logic
    const canvas = document.getElementById('dynamic-bg');
    const ctx = canvas.getContext('2d');

    let width, height;
    const particles = [];

    const resize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 136, 255, 0.5)';
            ctx.fill();
        }
    }

    for (let i = 0; i < 100; i++) particles.push(new Particle());

    const animate = () => {
        ctx.fillStyle = '#00040d';
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = 'rgba(0, 50, 100, 0.5)';
        ctx.lineWidth = 0.5;
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            for (let j = i + 1; j < particles.length; j++) {
                const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                if (dist < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    };
    animate();

    // Captcha Refresh logic
    const captchaImg = document.getElementById('captcha-img');
    const refreshCaptcha = async () => {
        try {
            const res = await fetch('/xxxxx/captcha/');
            const data = await res.json();
            captchaImg.src = 'data:image/png;base64,' + data.img;
        } catch (e) {
            console.error('Failed to get captcha');
        }
    };

    captchaImg.onclick = refreshCaptcha;
    refreshCaptcha();

    // RSA Encryption Helper using Web Crypto API (No external dependencies)
    const encryptPassword = async (password) => {
        try {
            const res = await fetch('/xxxxx/rsa-key/');
            const { pub_key } = await res.json();

            const pemHeader = "-----BEGIN PUBLIC KEY-----";
            const pemFooter = "-----END PUBLIC KEY-----";
            const pemContents = pub_key.substring(
                pub_key.indexOf(pemHeader) + pemHeader.length,
                pub_key.indexOf(pemFooter)
            ).replace(/\s/g, '');

            const binaryDerString = window.atob(pemContents);
            const binaryDer = new Uint8Array(binaryDerString.length);
            for (let i = 0; i < binaryDerString.length; i++) {
                binaryDer[i] = binaryDerString.charCodeAt(i);
            }

            const publicKey = await window.crypto.subtle.importKey(
                "spki",
                binaryDer,
                {
                    name: "RSA-OAEP",
                    hash: "SHA-256",
                },
                true,
                ["encrypt"]
            );

            const encrypted = await window.crypto.subtle.encrypt(
                { name: "RSA-OAEP" },
                publicKey,
                new TextEncoder().encode(password)
            );

            return window.btoa(String.fromCharCode(...new Uint8Array(encrypted)));
        } catch (e) {
            console.error('Encryption failed:', e);
            throw e;
        }
    };

    // Login Form Submission
    const loginForm = document.getElementById('login-form');
    loginForm.onsubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(loginForm);
        const data = Object.fromEntries(formData.entries());

        try {
            // Encrypt password during transmission
            if (window.LoadingModule) window.LoadingModule.show();
            data.password = await encryptPassword(data.password);

            if (window.FormModule) {
                window.FormModule.submit('/xxxxx/login/', data, (res) => {
                    if (window.NotifyModule) window.NotifyModule.show('访问授权成功，正在进入系统...');
                    setTimeout(() => {
                        window.location.href = '/xxxxx/';
                    }, 1000);
                }, (err) => {
                    if (window.NotifyModule) window.NotifyModule.show(err.message || '访问受阻');
                    refreshCaptcha();
                    loginForm.querySelector('[name="captcha"]').value = '';
                });
            }
        } catch (err) {
            if (window.NotifyModule) window.NotifyModule.show('安全传输环境初始化失败');
            if (window.LoadingModule) window.LoadingModule.hide();
        }
    };
});
