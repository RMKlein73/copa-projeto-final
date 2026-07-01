if (window.location.pathname.includes("index.html")) {
    window.alert("Bem-Vindo ao portal da seleção de Portugal!");
}

if (window.location.pathname.includes("tabela.html")) {
    window.alert("Bem-Vindo as Eliminatórias!");
}

if (window.location.pathname.includes("torcedores.html")) {
    window.alert("Bem-Vindo a página dos torcedores!");
}

if (window.location.pathname.includes("resultado.html")) {
    window.alert("Aqui estão seus Dados!");
}


function mudar_texto() {
    window.document.getElementById("titulo_copa").innerText = "Vai Portugal!";
}

function mudar_cor() {
    window.document.getElementById("titulo_copa").style.color = "darkgoldenrod";
}

function restaurar_cor() {
    window.document.getElementById("titulo_copa").style.color = "darkgreen";
}

const curiosidades = [
    "Cristiano Ronaldo é o maior artilheiro da história das seleções nacionais de futebol, superando a marca de 130 gols marcados por Portugal!",
    "Portugal conquistou o seu primeiro grande título internacional em 2016, ao vencer a Eurocopa contra a França na final.",
    "A seleção portuguesa também venceu a primeira edição da UEFA Nations League em 2019, derrotando os Países Baixos.",
    "Eusébio foi o principal destaque de Portugal na Copa de 1966, terminando como o artilheiro do torneio com 9 gols marcados."
];
let indiceCuriosidade = 0;

function alternarCuriosidade() {
    const elementoCuriosidade = window.document.getElementById("curiosidade_copa");
    if (elementoCuriosidade) {
        indiceCuriosidade = (indiceCuriosidade + 1) % curiosidades.length;
        elementoCuriosidade.innerText = curiosidades[indiceCuriosidade];
    }
}

function destacarClassificado(elemento) {
    elemento.style.color = "#00ff88";
    elemento.style.fontWeight = "bold";
}

function destacarUltimo(elemento) {
    elemento.style.color = "#ff4d4d";
    elemento.style.textDecoration = "line-through";
}

function resetarEstilo(elemento) {
    elemento.style.color = "";
    elemento.style.fontWeight = "";
    elemento.style.textDecoration = "";
}

function campoFoco(elemento) {
    elemento.style.backgroundColor = "#fffde7";
}

function campoDesfoco(elemento) {
    elemento.style.backgroundColor = "#fcfcfc";
}

function capitalizarNome(elemento) {
    elemento.value = elemento.value.toUpperCase();
}

function alertarSelecao(elemento) {
    console.log("Seleção selecionada: " + elemento.value);
}

function alternarTema() {
    const corpo = window.document.body;
    const botao = window.document.getElementById("btn-tema");
    
    if (corpo.classList.contains("tema-claro")) {
        corpo.classList.remove("tema-claro");
        if (botao) botao.innerText = "Modo Claro";
        localStorage.setItem("tema", "escuro");
    } else {
        corpo.classList.add("tema-claro");
        if (botao) botao.innerText = "Modo Escuro";
        localStorage.setItem("tema", "claro");
    }
}

function aplicarTemaSalvo() {
    const temaSalvo = localStorage.getItem("tema");
    const corpo = window.document.body;
    const botao = window.document.getElementById("btn-tema");

    if (temaSalvo === "claro") {
        corpo.classList.add("tema-claro");
        if (botao) botao.innerText = "Modo Escuro";
    } else {
        corpo.classList.remove("tema-claro");
        if (botao) botao.innerText = "Modo Claro";
    }
}

function carregarResultado() {
    const parametros = new URLSearchParams(window.location.search);

    const nome = parametros.get('nome');
    const dataNascimento = parametros.get('data_nascimento'); 
    const email = parametros.get('email');
    const selecao = parametros.get('selecao');
    const jogador = parametros.get('jogador');

    if (nome && window.document.getElementById('res-nome')) {
        const hoje = new Date();
        const dataNasc = new Date(dataNascimento);
        
        let idade = hoje.getFullYear() - dataNasc.getFullYear();
        const mes = hoje.getMonth() - dataNasc.getMonth();
        
        if (mes < 0 || (mes === 0 && hoje.getDate() < dataNasc.getDate())) {
            idade--;
        }

        let classificacao = "";
        if (idade <= 16) {
            classificacao = "Torcedor Mirim";
        } else if (idade >= 17 && idade <= 30) {
            classificacao = "Torcedor Novato";
        } else {
            classificacao = "Torcedor Experiente";
        }

        window.document.getElementById('res-nome').innerText = nome;
        window.document.getElementById('res-email').innerText = email;
        window.document.getElementById('res-selecao').innerText = selecao;
        window.document.getElementById('res-jogador').innerText = jogador;
        window.document.getElementById('res-data').innerText = `${dataNascimento} (${idade} anos - ${classificacao})`;
    }
}

window.addEventListener("DOMContentLoaded", aplicarTemaSalvo);

if (window.location.pathname.includes("resultado.html")) {
    window.onload = carregarResultado;
}