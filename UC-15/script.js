// Tarefa 1 – Saudação Personalizada

let nome = prompt("Digite seu nome:");
let cidade = prompt("De qual cidade você é?");

alert("Seja bem-vindo(a), " + nome + "! É um prazer conhecer alguém de " + cidade + ".");

console.log("Nome: " + nome);
console.log("Cidade: " + cidade);

// Tarefa 2 – Adivinhe o Número

let numeroSecreto = 7;

let tentativa = Number(prompt("Tente adivinhar o número secreto:"));

if (tentativa === numeroSecreto) {
    alert("Parabéns! Você acertou o número secreto.");
} else {
    alert("Que pena! Você errou. O número secreto era " + numeroSecreto + ".");
}

console.log("Tentativa do usuário: " + tentativa);