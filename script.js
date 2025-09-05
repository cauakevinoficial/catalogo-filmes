const API_KEY = "065185af82843de8f9f3d7ac5c09b6bc"; // você vai pegar no site TMDB
const API_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=pt-BR&page=1`;
const IMG_URL = "https://image.tmdb.org/t/p/w500";

async function carregarFilmes() {
  const resposta = await fetch(API_URL);
  const dados = await resposta.json();
  const container = document.getElementById("filmes-container");

  dados.results.forEach(filme => {
    const div = document.createElement("div");
    div.classList.add("filme");
    div.innerHTML = `
      <img src="${IMG_URL + filme.poster_path}" alt="${filme.title}">
      <h3>${filme.title}</h3>
    `;
    container.appendChild(div);
  });
}

carregarFilmes();
