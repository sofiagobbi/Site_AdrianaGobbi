
/* ==========================================
   1. MENU PARA CELULARES
========================================== */

// Seleciona o botão do menu no HTML
const botaoMenu = document.querySelector(".menu-toggle");

// Seleciona a navegação
const menu = document.querySelector(".menu");

// Quando o botão for clicado, abre ou fecha o menu
botaoMenu.addEventListener("click", function () {

    // Adiciona ou remove a classe "ativo"
    menu.classList.toggle("ativo");

    // Altera o símbolo do botão
    if (menu.classList.contains("ativo")) {
        botaoMenu.textContent = "✕";
        botaoMenu.setAttribute("aria-label", "Fechar menu");
    } else {
        botaoMenu.textContent = "☰";
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    }

});


// Fecha o menu automaticamente quando um link é clicado
const linksMenu = document.querySelectorAll(".menu a");

linksMenu.forEach(function (link) {

    link.addEventListener("click", function () {

        menu.classList.remove("ativo");
        botaoMenu.textContent = "☰";

    });

});


/* ==========================================
   2. ATUALIZAÇÃO AUTOMÁTICA DO ANO
========================================== */

// Obtém o ano atual do computador
const anoAtual = new Date().getFullYear();

// Insere o ano no elemento com ID "ano"
document.getElementById("ano").textContent = anoAtual;


/* ==========================================
   3. AMPLIAÇÃO DAS FOTOGRAFIAS
========================================== */

// Seleciona todas as imagens da galeria
const fotos = document.querySelectorAll(".foto-galeria");

// Cria uma camada para mostrar a fotografia ampliada
const visualizador = document.createElement("div");

visualizador.id = "visualizador";

// Configura a aparência da camada
visualizador.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.92);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    padding: 30px;
    cursor: zoom-out;
`;

// Cria a imagem que aparecerá ampliada
const imagemAmpliada = document.createElement("img");

imagemAmpliada.style.cssText = `
    max-width: 100%;
    max-height: 90vh;
    object-fit: contain;
`;

// Adiciona a imagem à camada
visualizador.appendChild(imagemAmpliada);

// Adiciona a camada ao documento
document.body.appendChild(visualizador);


// Percorre todas as fotografias da galeria
fotos.forEach(function (foto) {

    // Quando uma fotografia for clicada
    foto.addEventListener("click", function () {

        // Utiliza a mesma imagem da galeria
        imagemAmpliada.src = foto.src;

        // Copia a descrição da imagem
        imagemAmpliada.alt = foto.alt;

        // Mostra a camada de ampliação
        visualizador.style.display = "flex";

        // Impede a rolagem da página enquanto a imagem está aberta
        document.body.style.overflow = "hidden";

    });

});


// Fecha a imagem quando o fundo for clicado
visualizador.addEventListener("click", function () {

    visualizador.style.display = "none";

    // Libera novamente a rolagem da página
    document.body.style.overflow = "auto";

});


// Também permite fechar a imagem utilizando a tecla ESC
document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape") {

        visualizador.style.display = "none";

        document.body.style.overflow = "auto";

    }

});

/* Imagens ausentes não exibem ícones quebrados. */
document.querySelectorAll('.foto-galeria').forEach(foto => {
    const ocultar = () => { foto.remove(); const aviso = document.getElementById('aviso-galeria'); if (aviso) aviso.hidden = false; };
    foto.addEventListener('error', ocultar);
    if (foto.complete && !foto.naturalWidth) ocultar();
});
