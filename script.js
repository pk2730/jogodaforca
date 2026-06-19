const palavras = [
    "CASA",
    "CARRO",
    "ESCOLA",
    "COMPUTADOR",
    "JANELA",
    "CACHORRO",
    "GATO",
    "FUTEBOL",
    "PRAIA",
    "CELULAR"
];

let palavraSecreta = palavras [Math.floor(Math.random() * palavras.length)];


let palavraOculta = [];

for (let i = 0; i < palavraSecreta.length; i++) {
    palavraOculta.push("_");
}
let tentativas = 6;
let letrasUsadas = [];

const palavra = document.getElementById("palavra");
const tentativasTexto = document.getElementById("tentativas");
const mensagem = document.getElementById("mensagem");
const letraInput = document.getElementById("letra");

palavra.textContent = palavraOculta.join(" ");

document
    .getElementById("Jogar")
    .addEventListener("click", jogar);

function jogar() {

    let letra = letraInput.value.toUpperCase();

    letraInput.value = "";

    if (letra === "") {
        return;
    }

    
    let acertou = false;

    for (let i = 0; i < palavraSecreta.length; i++) {

        if (palavraSecreta[i] === letra) {
            palavraOculta[i] = letra;
            acertou = true;
        }
    }

    if (!acertou) {
        tentativas--;
        tentativasTexto.textContent = tentativas;
    }

    palavra.textContent = palavraOculta.join(" ");

    if (palavraOculta.join("") === palavraSecreta) {
        mensagem.textContent = "🎉 Você venceu!";
        
    }

   
}
