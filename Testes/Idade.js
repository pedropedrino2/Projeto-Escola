const readline = require("readline");

// ======================
// Funções utilitárias
// ======================
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const hoje = new Date();
const anoAtual = hoje.getFullYear();
const mesAtual = hoje.getMonth() + 1;
const diaAtual = hoje.getDate();

const ehBissexto = ano => (ano % 4 === 0 && (ano % 100 !== 0 || ano % 400 === 0));

const diasPorMes = (mes, ano) => [31, ehBissexto(ano) ? 29 : 28, 31,30,31,30,31,31,30,31,30,31][mes-1];

const validarData = (dia, mes, ano) => dia >= 1 && dia <= diasPorMes(mes, ano) && mes >=1 && mes <=12;

const calcularIdade = (dia, mes, ano) => {
    let idade = anoAtual - ano;
    if (mesAtual < mes || (mesAtual === mes && diaAtual < dia)) idade--;
    return idade;
};

const faixaEtaria = idade => idade<=12?"Criança":idade<=17?"Adolescente":idade<=59?"Adulto":"Idoso";

const diasParaAniversario = (dia, mes) => {
    let prox = new Date(anoAtual, mes-1, dia);
    if (prox < hoje) prox.setFullYear(anoAtual+1);
    return Math.ceil((prox-hoje)/(1000*60*60*24));
};

const diasDeVida = (dia, mes, ano) => Math.floor((hoje - new Date(ano, mes-1, dia)) / (1000*60*60*24));

const periodosVividos = ano => ({
    milenios: Math.floor((anoAtual-1)/1000)+1 - Math.floor((ano-1)/1000),
    seculos: Math.floor((anoAtual-1)/100)+1 - Math.floor((ano-1)/100),
    decadas: Math.floor(anoAtual/10) - Math.floor(ano/10)
});

// ======================
// Entrada do usuário
// ======================
function perguntar(msg, validar, callback) {
    rl.question(msg, input => {
        const valor = parseInt(input);
        if(!validar(valor)) {
            console.log("❌ Data inválida, tente novamente.");
            return perguntar(msg, validar, callback);
        }
        callback(valor);
    });
}

function iniciar() {
    console.log("📌 Calculador de Datas");
    console.log("1 - Idade | 2 - Dias p/ aniversário | 3 - Dias de vida | 4 - Todas infos");

    perguntar("Escolha uma opção (1-4): ", v => v>=1 && v<=4, opcao => {
        perguntar("Dia de nascimento: ", d => d>=1 && d<=31, dia => {
            perguntar("Mês de nascimento (1-12): ", m => m>=1 && m<=12, mes => {
                const anoValidar = opcao===2?2000:anoAtual;
                if(!validarData(dia, mes, anoValidar)) {
                    console.log("❌ Data inválida, tente novamente.");
                    return iniciar();
                }
                if(opcao===2) {
                    console.log(`🎉 Faltam ${diasParaAniversario(dia, mes)} dias para seu aniversário`);
                    return rl.close();
                }
                perguntar("Ano de nascimento: ", a => !isNaN(a), ano => {
                    if(!validarData(dia, mes, ano)) {
                        console.log("❌ Data inválida, tente novamente.");
                        return iniciar();
                    }
                    mostrarResultados(opcao, dia, mes, ano);
                });
            });
        });
    });
}

// ======================
// Mostrar resultados
// ======================
function mostrarResultados(opcao, dia, mes, ano) {
    const idade = calcularIdade(dia, mes, ano);
    const faixa = faixaEtaria(idade);
    const diasVida = diasDeVida(dia, mes, ano);
    const periodos = periodosVividos(ano);

    const frasesPeriodos = `Você já viveu ${periodos.milenios} ${periodos.milenios===1?"milênio":"milênios"}, ` +
                            `${periodos.seculos} ${periodos.seculos===1?"século":"séculos"}, ` +
                            `${periodos.decadas} ${periodos.decadas===1?"década":"décadas"}`;

    if(opcao===1) console.log(`📅 Idade: ${idade} anos (${faixa})\n🗓️ ${frasesPeriodos}`);
    else if(opcao===3) console.log(`🗓️ Dias de vida: ${diasVida}\n📅 Idade: ${idade} anos (${faixa})\n🗓️ ${frasesPeriodos}`);
    else if(opcao===4) console.log(`📅 Idade: ${idade} anos (${faixa})\n🎉 Faltam ${diasParaAniversario(dia, mes)} dias p/ aniversário\n🗓️ Dias de vida: ${diasVida}\n🗓️ ${frasesPeriodos}`);
    
    rl.close();
}

// ======================
// Iniciar programa
// ======================
iniciar();





