/*# 1️⃣ Desafio Classificador de nível de Herói

**O Que deve ser utilizado**

- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisões

## Objetivo

Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:

Se XP for menor do que 1.000 = Ferro
Se XP for entre 1.001 e 2.000 = Bronze
Se XP for entre 2.001 e 5.000 = Prata
Se XP for entre 5.001 e 7.000 = Ouro
Se XP for entre 7.001 e 8.000 = Platina
Se XP for entre 8.001 e 9.000 = Ascendente
Se XP for entre 9.001 e 10.000= Imortal
Se XP for maior ou igual a 10.001 = Radiante

## Saída

Ao final deve se exibir uma mensagem:
"O Herói de nome **{nome}** está no nível de **{nivel}**"
*/
//require() → importa um módulo  /  "readline" → módulo nativo do Node
const readline = require("readline");
//process.stdin	O que o usuário digita / process.stdout	O que o programa mostra
//readline.createInterface cria o mecanismo que permite ler o que o usuário digita no terminal.
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite seu nome de herói: ", (nomeHeroi) => {
  rl.question("Quantidade de experiência (XP) do herói: ", (xpInput) => {
    //Converte o texto digitado na pergunta 2 para número
    const xp = Number(xpInput);

    if (isNaN(xp)) {
      console.log("XP inválido!");
    } else {
      switch (true) {
        case xp <= 1000:
          console.log(`O Herói de nome ${nomeHeroi} está no nível Ferro!`);
          break;
        case xp <= 2000:
          console.log(`O Herói de nome ${nomeHeroi} está no nível Bronze!`);
          break;
        case xp <= 5000:
          console.log(`O Herói de nome ${nomeHeroi} está no nível Prata!`);
          break;
        case xp <= 7000:
          console.log(`O Herói de nome ${nomeHeroi} está no nível Ouro!`);
          break;
        case xp <= 8000:
          console.log(`O Herói de nome ${nomeHeroi} está no nível Platina!`);
          break;
        case xp <= 9000:
          console.log(`O Herói de nome ${nomeHeroi} está no nível Ascendente!`);
          break;
        case xp <= 10000:
          console.log(`O Herói de nome ${nomeHeroi} está no nível Imortal!`);
          break;
        default:
          console.log(`O Herói de nome ${nomeHeroi} está no nível Radiante!`);
      }
    }

    rl.close();
  });
});
