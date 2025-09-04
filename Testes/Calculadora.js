const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function calcular() {
    rl.question('Digite a operação (ex: 2 + 3) ou "sair" para encerrar: ', (input) => {
        if (input.toLowerCase() === 'sair') {
            console.log('Calculadora encerrada.');
            rl.close();
            return;
        }

        try {
            const resultado = eval(input); // avalia a expressão diretamente
            console.log(`Resultado: ${resultado}`);
        } catch (err) {
            console.log('Entrada inválida! Tente algo como: 5 * 3');
        }

        calcular(); // chama novamente para nova operação
    });
}

calcular();
