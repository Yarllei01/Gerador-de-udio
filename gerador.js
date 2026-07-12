const googleTTS = require('google-tts-api');
const fs = require('fs');

async function executar() {
    for (let i = 501; i <=700; i++) {
        const texto = `senha ${i}`;
        const base64 = await googleTTS.getAudioBase64(texto, {
            lang: 'pt',
            slow: false
        });
        const buffer = Buffer.from(base64, 'base64');
        fs.writeFileSync(`senha_${i}.mp3`, buffer);
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
}

executar();