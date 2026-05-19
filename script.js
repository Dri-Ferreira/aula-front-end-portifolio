const botaoTema =
    document.getElementById("botao-tema");

const titulo =
    document.getElementById("titulo");

const textoSobre =
    document.getElementById("texto-sobre");

let temaClaro = false;

botaoTema.onclick = function () {

    if (temaClaro === false) {

        document.body.style.backgroundColor =
            "#f5f5f5";

        document.body.style.color =
            "#000000";

        titulo.style.background =
            "none";

        titulo.style.webkitTextFillColor =
            "#000000";

        textoSobre.innerText =
            "Tema claro ativado com JavaScript através da manipulação do DOM.";

        botaoTema.innerText =
            "Voltar Tema Escuro";

        temaClaro = true;

    } else {

        document.body.style.backgroundColor =
            "#050505";

        document.body.style.color =
            "#f5f5f5";

        titulo.style.background =
            "linear-gradient(to right, #ffffff, #8b8b8b)";

        titulo.style.webkitBackgroundClip =
            "text";

        titulo.style.webkitTextFillColor =
            "transparent";

        textoSobre.innerText =
            "Meu nome é Adriano Hilário Ferreira, sou formado em Análise e Desenvolvimento de Sistemas pela Faculdade Pitágoras.";

        botaoTema.innerText =
            "Alterar Tema";

        temaClaro = false;

    }

};