/*
    ARQUIVO DE PUBLICAÇÕES - ADRIANA GOBBI

    Este arquivo contém:
    - Dados das publicações antigas;
    - Datas e textos;
    - Registros históricos;
    - Fotografias;
    - Sistema de pesquisa.

    As imagens usam caminhos locais; consulte a documentação de migração.
*/

// Lista de publicações recuperadas do blog antigo.
const publicacoes = [

    {
        titulo: "Programa Raízes e Tradição",
        data: "01 de junho de 2013",
        resumo: "Em breve estará no ar o mais novo programa tradicionalista: Raízes e Tradição. Registro do primeiro programa.",
        imagens: ["../imagens/raizes-tradicao.jpg"],
        video: "iw0AEiRuBRc"
    },

    {
        titulo: "Adriana Gobbi nos 20 anos de João Kuiudo",
        data: "10 de maio de 2013",
        resumo: "Adriana Gobbi foi convidada para fazer parte da grande festa de aniversário de 20 anos de humor com João Kuiudo. O evento aconteceu no Lang Palace Hotel e contou com casa cheia.",
        imagens: [],
        video: "Uk3jm8BffYM"
    },

    {
        titulo: "Acampamento Farroupilha 2012",
        data: "25 de março de 2013",
        resumo: "Registro do show de Adriana Gobbi no Acampamento Farroupilha 2012, com o acompanhamento dos amigos músicos Daniel Lock, Felipe Lock e Nelson Castro.\n\nLegenda original: Felipe Lock, Adriana Gobbi, Nelson Castro e Daniel Lock.",
        imagens: []
    },

    {
        titulo: "Programa O Sul sem Fronteira",
        data: "20 de março de 2013",
        resumo: "Gravando o programa O Sul sem Fronteira com o amigo Nédio Vani, transmitido pelo Canal 20 da NET, TV Sul Brasil.",
        imagens: []
    },

    {
        titulo: "Programa Oh de Casa",
        data: "19 de março de 2013",
        resumo: "Amigos catarinenses, no mês de abril o programa Oh de Casa apresenta um especial com Adriana Gobbi. ",
        imagens: []
    },

    {
        titulo: "Shows 2013",
        data: "19 de março de 2013",
        resumo: "Amigos admiradores da música gaúcha, estamos organizando as datas de shows para os meses de maio e junho.\n\nA publicação original informava contatos telefônicos da época. Esses números não foram reproduzidos para evitar que sejam confundidos com contatos atuais.",
        imagens: []
    },

    {
        titulo: "Uma trajetória de sucesso",
        data: "18 de março de 2013",
        resumo: `Adriana Gobbi iniciou sua vida artística com 7 anos de idade. Aos 14 anos partiu para os palcos, sempre com o apoio de seus pais, onde teve a possibilidade de manter uma brilhante carreira musical tocando acordeon e gaita de botão.

Nos 22 anos de carreira, Adriana Gobbi teve a oportunidade de gravar 3 CDs e 1 DVD.

Seu primeiro CD teve o título de "Vaneira Velha", uma experiência inesquecível por ser sua primeira gravação.

Depois de alguns anos, Adriana Gobbi grava seu 2º CD, com o título de "Dedos Mágicos". Nesse período artístico, já fazia shows em todo o Brasil, incluindo Mato Grosso, São Paulo, Rondônia, Acre, Manaus e todo o Sul do Brasil.

Diante do sucesso e do número de shows, Adriana Gobbi partiu para a gravação do seu 3º trabalho, regravando algumas músicas conhecidas no tradicionalismo e lançando músicas novas. Esse seu 3º CD, "Dêlhe-Gaita", marcou seu sucesso entre as mulheres gaiteiras que trabalham diretamente com a música gaúcha, viajando mais longe e levando sua música até o estado de Roraima.

Com a boa aceitação do repertório do CD Dêlhe-Gaita, Adriana Gobbi grava em Chapecó seu 1º DVD, onde pôde mostrar em vídeo seu trabalho, contando sua história e com participações ilustres em depoimentos como Gildinho, Valdir Santos, Ari Santos, dentre outras pessoas significativamente importantes em sua carreira.

Na época da publicação, Adriana Gobbi trabalhava em seu 4º CD, montando o repertório e organizando um novo trabalho.

Aos amantes da música gaúcha, a certeza de um novo sucesso em vista.`,
        imagens: [
            "../imagens/registro-11.jpg",
            "../imagens/registro-22.jpg",
            "../imagens/registro-33.jpg",
            "../imagens/capa-dvd.jpg",
            "../imagens/rotulo-dvd.jpg"
]
    }

];


/*
    FUNÇÃO: criarPublicacao

    Recebe os dados de uma publicação e monta
    seu cartão visual na página.
*/

function criarPublicacao(publicacao) {

    const artigo = document.createElement("article");
    artigo.className = "publicacao";

    const conteudo = document.createElement("div");
    conteudo.className = "publicacao-conteudo";

    const data = document.createElement("span");
    data.className = "data";
    data.textContent = publicacao.data;

    const titulo = document.createElement("h3");
    titulo.textContent = publicacao.titulo;

    const resumo = document.createElement("p");
    resumo.textContent = publicacao.resumo;

    conteudo.appendChild(data);
    conteudo.appendChild(titulo);
    conteudo.appendChild(resumo);

    // Cria a galeria somente se houver imagens cadastradas.
    if (publicacao.imagens.length > 0) {

        const galeria = document.createElement("div");
        galeria.className = "galeria";

        publicacao.imagens.forEach(endereco => {

            const imagem = document.createElement("img");

            imagem.src = endereco;
            imagem.alt = "Fotografia da publicação " + publicacao.titulo;
            imagem.loading = "lazy";
            // Oculta apenas a mídia indisponível, preservando o texto.
            imagem.addEventListener("error", () => { ancora.remove(); if (!galeria.children.length) galeria.remove(); });

            // Abre a fotografia original em outra aba; não recorta a imagem.
            const ancora = document.createElement("a");
            ancora.href = endereco;
            ancora.target = "_blank";
            ancora.rel = "noopener noreferrer";
            ancora.appendChild(imagem);
            galeria.appendChild(ancora);
        });

        conteudo.appendChild(galeria);
    }

    // Vídeos associados ao tema na barra lateral do blog antigo.
    // O visitante escolhe abrir o YouTube; não há reprodução automática.
    if (publicacao.video) {
        const video = document.createElement("a");
        video.className = "link-original video";
        video.href = "https://www.youtube.com/watch?v=" + publicacao.video;
        video.target = "_blank";
        video.rel = "noopener noreferrer";
        video.textContent = "Assistir ao vídeo no YouTube";
        conteudo.appendChild(video);
    }
    artigo.appendChild(conteudo);

    return artigo;
}


/*
    FUNÇÃO: mostrarPublicacoes

    Exibe as publicações na página.
    Também permite filtrar os resultados da pesquisa.
*/

function mostrarPublicacoes(filtro = "") {

    const lista = document.getElementById("lista-publicacoes");
    const mensagem = document.getElementById("sem-resultados");

    lista.innerHTML = "";

    // Normaliza acentos para que "raizes" encontre "Raízes".
    const normalizar = texto => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    const termo = normalizar(filtro);

    const filtradas = publicacoes.filter(publicacao => {

        return (
            normalizar(publicacao.titulo).includes(termo) ||
            normalizar(publicacao.resumo).includes(termo) ||
            normalizar(publicacao.data).includes(termo)
        );

    });

    filtradas.forEach(publicacao => {

        lista.appendChild(criarPublicacao(publicacao));

    });

    mensagem.hidden = filtradas.length !== 0;
    document.getElementById("contador").textContent = `${filtradas.length} de ${publicacoes.length} publicações`;
}


/*
    PESQUISA

    Quando o visitante digitar no campo de pesquisa,
    a lista será atualizada automaticamente.
*/

const campoPesquisa = document.getElementById("pesquisa");

campoPesquisa.addEventListener("input", function () {

    mostrarPublicacoes(this.value);

});


// Exibe todas as publicações quando a página é aberta.
mostrarPublicacoes();
