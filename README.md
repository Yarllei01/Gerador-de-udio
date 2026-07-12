\# Gerador de Áudios de Senhas



Um script em Node.js para gerar arquivos de áudio `.mp3` em massa, utilizando o motor de conversão de texto em fala do Google.



\## Instalação



Certifique-se de ter o Node.js instalado. Crie uma pasta local e execute os comandos abaixo no terminal:



```bash

npm init -y

npm install google-tts-api

## Como Usar (Código Base)

Crie um arquivo chamado gerador.js na raiz do projeto e insira a lógica abaixo:



JavaScript

const googleTTS = require('google-tts-api');

const fs = require('fs');



async function executar() {

&#x20;   for (let i = 11; i <= 100; i++) {

&#x20;       const texto = `senha ${i}`;

&#x20;       const base64 = await googleTTS.getAudioBase64(texto, {

&#x20;           lang: 'pt',

&#x20;           slow: false

&#x20;       });

&#x20;       const buffer = Buffer.from(base64, 'base64');

&#x20;       fs.writeFileSync(`senha\_${i}.mp3`, buffer);

&#x20;       await new Promise(resolve => setTimeout(resolve, 1000));

&#x20;   }

}



executar();

## Para execução:



Bash

node gerador.js

## Como Customizar

Você pode adaptar o script facilmente para diferentes necessidades alterando o que é passado para a variável texto e como o arquivo é salvo.



\## 1. Gerar Apenas Números

Se a intenção for ter apenas os áudios numéricos, altere a declaração da variável texto para receber apenas o valor de i e atualize o caminho do arquivo:



JavaScript

const googleTTS = require('google-tts-api');

const fs = require('fs');



async function executar() {

&#x20;   for (let i = 1; i <= 10; i++) {

&#x20;       const texto = `${i}`;

&#x20;       const base64 = await googleTTS.getAudioBase64(texto, {

&#x20;           lang: 'pt',

&#x20;           slow: false

&#x20;       });

&#x20;       const buffer = Buffer.from(base64, 'base64');

&#x20;       fs.writeFileSync(`${i}.mp3`, buffer);

&#x20;       await new Promise(resolve => setTimeout(resolve, 1000));

&#x20;   }

}



executar();


## 2. Gerar Textos Customizados

Se a sua necessidade for gravar frases específicas em vez de uma sequência numérica, você pode criar um array com os textos desejados e percorrer essa lista:



JavaScript

const googleTTS = require('google-tts-api');

const fs = require('fs');



async function executar() {

&#x20;   const frases = \["Atendimento preferencial", "Caixa livre", "Aguarde um momento"];



&#x20;   for (let i = 0; i < frases.length; i++) {

&#x20;       const texto = frases\[i];

&#x20;       const base64 = await googleTTS.getAudioBase64(texto, {

&#x20;           lang: 'pt',

&#x20;           slow: false

&#x20;       });

&#x20;       const buffer = Buffer.from(base64, 'base64');

&#x20;       const nomeArquivo = texto.replace(/ /g, '\_').toLowerCase();

&#x20;       fs.writeFileSync(`${nomeArquivo}.mp3`, buffer);

&#x20;       await new Promise(resolve => setTimeout(resolve, 1000));

&#x20;   }

}



executar();

