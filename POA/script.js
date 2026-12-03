const formulario = document.getElementById("form-filtros");

const pesquisa = document.getElementById("pesquisa");
const regiao = document.getElementById("regiao");
const categoria = document.getElementById("categoria");
const preco = document.getElementById("preco");

const botaoLimpar = document.getElementById("limpar");

const cartoes = document.querySelectorAll(".lugar");

const quantidade = document.getElementById("quantidade");
const aviso = document.getElementById("sem-resultados");

const atalhos = document.querySelectorAll("[data-regiao]");




function filtrarLugares() {

    const texto = pesquisa.value.toLowerCase().trim();

    const regiaoEscolhida = regiao.value;
    const categoriaEscolhida = categoria.value;
    const precoEscolhido = preco.value;

    let encontrados = 0;


    cartoes.forEach(function(cartao) {

        const conteudo = cartao.textContent.toLowerCase();

        const combinaTexto = conteudo.includes(texto);

        const combinaRegiao =
            regiaoEscolhida === "todas" ||
            cartao.dataset.regiao === regiaoEscolhida;

        const combinaCategoria =
            categoriaEscolhida === "todas" ||
            cartao.dataset.categoria === categoriaEscolhida;

        const combinaPreco =
            precoEscolhido === "todos" ||
            cartao.dataset.preco === precoEscolhido;


        const mostrar =
            combinaTexto &&
            combinaRegiao &&
            combinaCategoria &&
            combinaPreco;


        cartao.hidden = !mostrar;

        if (mostrar) {
            encontrados++;
        }

    });




    quantidade.textContent =
        encontrados +
        (encontrados === 1
            ? " lugar encontrado"
            : " lugares encontrados");




    aviso.hidden = encontrados !== 0;

}



formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    filtrarLugares();

});



pesquisa.addEventListener("input", filtrarLugares);




regiao.addEventListener("change", filtrarLugares);

categoria.addEventListener("change", filtrarLugares);

preco.addEventListener("change", filtrarLugares);



atalhos.forEach(function(botao) {

    botao.addEventListener("click", function() {

        regiao.value = botao.dataset.regiao;

        atalhos.forEach(function(item) {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        filtrarLugares();

        document.getElementById("lugares").scrollIntoView({
            behavior: "smooth"
        });

    });

});


botaoLimpar.addEventListener("click", function() {

    formulario.reset();

    atalhos.forEach(function(botao) {
        botao.classList.remove("ativo");
    });

    filtrarLugares();

    pesquisa.focus();

});


filtrarLugares();
