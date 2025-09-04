let MsMeteoro = 3000;
let KmsMeteoro = MsMeteoro / 1000;

let MMeteoro = 300;
let KmMeteoro = MMeteoro / 1000;

let KgMeteoro = 200;
let TnMeteoro = KgMeteoro / 1000;

// calcula o impacto só depois de todas variáveis estarem prontas
let ImpactoMeteoro = KmsMeteoro * TnMeteoro * KmMeteoro;

let PessoasNaTerra = 8000000000;
let PessoasMortas = ImpactoMeteoro * 1000;
let PessoasRestantes = PessoasNaTerra - PessoasMortas;

// aqui usa crase para interpolação
console.log(`${PessoasRestantes} Pessoas Restantes`);

