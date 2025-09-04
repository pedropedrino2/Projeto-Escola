const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const carroDireita = `
   ______
  /|_||_\\\`.__
 (   _    _ _\\
 ='-(_)--(_)-'
`;

const carroEsquerda = `
   ______
  __.'/_||_|\\
 /_ _    _   )
 '-(_)--(_)-='
`;

async function animarCarro() {
    const largura = process.stdout.columns || 80; 
    let sentido = 1; // 1 para direita, -1 para esquerda
    let pos = 0;

    while (true) {
        console.clear();
        const espaço = ' '.repeat(pos);
        const carroAtual = sentido === 1 ? carroDireita : carroEsquerda;
        console.log(espaço + carroAtual.replace(/\n/g, '\n' + espaço));
        await sleep(0); // taxa de frames

        pos += sentido;

        if (pos >= largura - 10) sentido = -1; // largura 10
        if (pos <= 0) sentido = 1;
    }
}

animarCarro();

