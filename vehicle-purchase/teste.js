import readline from 'readline';
import { needsLicense, chooseVehicle, calculateResellPrice } from './vehicle-purchase.js';

// Cria a interface para perguntar e ler a resposta no terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('--- QUIZ INTERATIVO DE VEÍCULOS ---\n');

// 1. Pergunta sobre a licença
rl.question('Digite um tipo de veículo (ex: car, bike, truck): ', (veiculo) => {
    const precisaDeCnh = needsLicense(veiculo);
    console.log(`Precisa de habilitação? -> ${precisaDeCnh}\n`);

    // 2. Pergunta para comparar dois veículos
    rl.question('Digite o nome do primeiro veículo para comparar: ', (v1) => {
        rl.question('Digite o nome do segundo veículo: ', (v2) => {
            const escolha = chooseVehicle(v1, v2);
            console.log(`Recomendação: ${escolha}\n`);

            rl.close(); // Fecha o terminal
        });
    });
});