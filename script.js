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

let palavraSecreta;
let palavraOculta;
let tentativas;
let letrasUsadas;

const palavra = document.getElementById("palavra");
const tentativasTexto = document.getElementById("tentativas");
const mensagem = document.getElementById("mensagem");
const letraInput = document.getElementById("letra");
const letrasTentadas = document.getElementById("letrasTentadas");

document.getElementById("Tentar").addEventListener("click", Tentar);
document.getElementById("NovoJogo").addEventListener("click", novoJogo);

function iniciarJogo(){

    palavraSecreta = palavras[Math.floor(Math.random() * palavras.length)];

    palavraOculta = [];

    for(let i = 0; i < palavraSecreta.length; i++){
        palavraOculta.push("_");
    }

    tentativas = 6;
    letrasUsadas = [];

    palavra.textContent = palavraOculta.join(" ");
    tentativasTexto.textContent = tentativas;
    letrasTentadas.textContent = "";
    mensagem.textContent = "";

    letraInput.disabled = false;
    document.getElementById("Tentar").disabled = false;
}

function Tentar(){

    let letra = letraInput.value.toUpperCase();

    letraInput.value = "";

    if(letra == ""){
        mensagem.textContent = "Digite uma letra!";
        return;
    }

    if(letrasUsadas.includes(letra)){
        mensagem.textContent = "Você já tentou essa letra!";
        return;
    }

    letrasUsadas.push(letra);
    letrasTentadas.textContent = letrasUsadas.join(", ");

    let acertou = false;

    for(let i = 0; i < palavraSecreta.length; i++){

        if(palavraSecreta[i] == letra){
            palavraOculta[i] = letra;
            acertou = true;
        }

    }

    if(!acertou){
        tentativas--;
    }

    palavra.textContent = palavraOculta.join(" ");
    tentativasTexto.textContent = tentativas;

    if(palavraOculta.join("") == palavraSecreta){
        mensagem.textContent = " Você venceu!";
        letraInput.disabled = true;
        document.getElementById("Jogar").disabled = true;
    }

    if(tentativas == 0){
        mensagem.textContent = " Você perdeu! A palavra era: " + palavraSecreta;
        palavra.textContent = palavraSecreta;
        letraInput.disabled = true;
        document.getElementById("Jogar").disabled = true;
    }

}

function novoJogo(){
    iniciarJogo();
}

iniciarJogo();