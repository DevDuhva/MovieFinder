const btnBuscar = document.getElementById("btnBuscar");
const resultado = document.getElementById("resultado");

btnBuscar.addEventListener("click", buscarFilme);

async function buscarFilme(){

    let pesquisa = document
        .getElementById("pesquisa")
        .value
        .trim();

    if(pesquisa == ""){
        resultado.innerHTML =
        "<p class='erro'>Digite um filme ou série.</p>";
        return;
    }

    try{

        let resposta = await fetch(
            `https://api.tvmaze.com/search/shows?q=${pesquisa}`
        );

        let dados = await resposta.json();

        if(dados.length == 0){
            resultado.innerHTML =
            "<p class='erro'>Filme ou série não encontrado.</p>";
            return;
        }

        let serie = dados[0].show;

        let ano = "Não informado";

        if(serie.premiered){
            ano = serie.premiered.substring(0,4);
        }

        resultado.innerHTML = `
            <div class="card">
                <img src="${serie.image.medium}">

                <div class="info">
                    <h2>${serie.name}</h2>

                    <p><strong>Ano:</strong> ${ano}</p>

                    <p><strong>Gêneros:</strong>
                    ${serie.genres.join(", ")}</p>

                    <p>${serie.summary}</p>
                </div>
            </div>
        `;

    }catch{

        resultado.innerHTML =
        "<p class='erro'>Erro ao conectar com a API.</p>";

    }
}