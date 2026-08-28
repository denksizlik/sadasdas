// --- MATRIX LOG PANELİ (ŞİFRELİ) ---
app.get('/log', (req, res) => {
    const PASSWORD = 'zwoxcan99';

    // URL'den gelen şifreyi kontrol et (örn: /log?key=zwoxcan99)
    const userKey = req.query.key;

    // Eğer şifre yanlışsa veya hiç girilmemişse, JavaScript prompt'u ile şifre sor
    if (userKey !== PASSWORD) {
        return res.send(`
        <!DOCTYPE html>
        <html lang="tr">
        <head>
            <meta charset="UTF-8">
            <title>Yetkisiz Erişim</title>
            <style>
                body { background-color: black; color: #00ff00; font-family: 'Courier New', monospace; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
                .box { text-align: center; border: 2px solid #00ff00; padding: 20px; }
                .error { color: red; }
            </style>
        </head>
        <body>
            <div class="box">
                <h1 class="error">[ ERİŞİM ENGELLENDİ ]</h1>
                <p>Bu alan sadece yetkili personel içindir.</p>
                <button onclick="askPassword()">Giriş Yap</button>
            </div>
            <script>
                function askPassword() {
                    var pass = prompt("Şifre nedir?");
                    if (pass === "zwoxcan99") {
                        window.location.href = "/log?key=zwoxcan99";
                    } else {
                        alert("Yanlış şifre!");
                    }
                }
            </script>
        </body>
        </html>
        `);
    }

    // Şifre doğruysa Matrix panelini göster
    res.send(`
    <!DOCTYPE html>
    <html lang="tr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ZWOX_SECURE_LOG.exe</title>
        <style>
            body { background-color: black; color: #00ff00; font-family: 'Courier New', monospace; overflow: hidden; }
            canvas { position: fixed; top: 0; left: 0; z-index: 0; }
            .log-container { position: relative; z-index: 10; margin: 20px; padding: 20px; border: 2px solid #00ff00; background: rgba(0,0,0,0.8); max-height: 80vh; overflow-y: auto; }
            h1 { text-shadow: 0 0 10px #00ff00; }
            table { width: 100%; border-collapse: collapse; }
            th, td { text-align: left; padding: 8px; border-bottom: 1px solid #00ff00; }
            th { color: #00ff00; text-shadow: 0 0 5px #00ff00; }
            .marker { color: #ff0000; text-shadow: 0 0 10px #ff0000; }
            .matrix-text { color: #00ff00; text-shadow: 0 0 5px #00ff00; }
        </style>
    </head>
    <body>
        <canvas id="c"></canvas>
        <div class="log-container">
            <h1 class="marker">[SYSTEM ONLINE] :: ZWOX_LOG.exe</h1>
            <p class="matrix-text">> Ziyaretçi takip sistemi aktif. Şifre doğrulandı. Mouse ile ekrana dokunun...</p>
            <table id="logTable">
                <thead>
                    <tr>
                        <th>ZAMAN</th>
                        <th>IP ADRESİ</th>
                        <th>CİHAZ BİLGİSİ</th>
                    </tr>
                </thead>
                <tbody>
                    ${logs.map(log => `
                    <tr>
                        <td>${log.time}</td>
                        <td>${log.ip}</td>
                        <td>${log.userAgent.substring(0, 80)}...</td>
                    </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>

        <script>
            // Matrix Yağmur Efekti
            const canvas = document.getElementById('c');
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
            const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            const nums = '0123456789';
            const alphabet = katakana + latin + nums;
            const fontSize = 16;
            const columns = canvas.width / fontSize;
            const drops = [];
            for(let x = 0; x < columns; x++) drops[x] = 1;

            function draw() {
                ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#0F0';
                ctx.font = fontSize + 'px monospace';
                for(let i = 0; i < drops.length; i++) {
                    const text = alphabet[Math.floor(Math.random() * alphabet.length)];
                    ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                    if(drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
                    drops[i]++;
                }
            }
            setInterval(draw, 33);
        </script>
    </body>
    </html>
    `);
});