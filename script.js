document.getElementById('formulariologin').addEventListener('submit', function(e) {
  e.preventDefault();
  window.location.href = 'paginicial.html';
});

  
async function buscarFilmesTeste(query) {
  const url = `https://moviesdatabase.p.rapidapi.com/titles/search/title/${encodeURIComponent(query)}`;

  try {
    const resposta = await fetch(url, {
      method: 'GET',
      headers: {
        'X-RapidAPI-Host': 'moviesdatabase.p.rapidapi.com',
        'X-RapidAPI-Key': 'SUA_CHAVE_RAPIDAPI_AQUI' // Necessário criar conta no RapidAPI para obter chave
      }
    });

    const dados = await resposta.json();
    return dados.results || [];
  } catch (e) {
    console.error('Erro na busca filmes teste:', e);
    return [];
  }
}


function criarElementoFilmeOMDb(filme) {
  const div = document.createElement('div');
  div.classList.add('film-item');

  const img = document.createElement('img');
  img.classList.add('film-poster');
  img.src = filme.Poster !== "N/A"
    ? filme.Poster
    : 'https://via.placeholder.com/60x80?text=Sem+Imagem';
  img.alt = filme.Title;

  const info = document.createElement('div');
  info.classList.add('film-info');

  const titulo = document.createElement('a');
  titulo.classList.add('film-title');
  titulo.href = `https://www.imdb.com/title/${filme.imdbID}/`;
  titulo.target = '_blank';
  titulo.textContent = filme.Title;

  const genero = document.createElement('div');
  genero.classList.add('film-genre');
  genero.textContent = filme.Year;

  info.appendChild(titulo);
  info.appendChild(genero);

  const menu = document.createElement('div');
  menu.classList.add('dots-menu');
  menu.textContent = '•••';

  div.appendChild(img);
  div.appendChild(info);
  div.appendChild(menu);

  return div;
}

async function atualizarListaOMDb(query) {
  const filmes = await buscarFilmesOMDb(query);
  const lista = document.querySelector('.film-list');
  lista.innerHTML = '';
  if (filmes) {
    filmes.slice(0, 10).forEach(filme => {
      lista.appendChild(criarElementoFilmeOMDb(filme));
    });
  }
}

const inputBusca = document.querySelector('.search-bar input');
inputBusca.addEventListener('input', (event) => {
  const termo = event.target.value.trim();
  if (termo.length > 2) {
    atualizarListaOMDb(termo);
  } else {
    document.querySelector('.film-list').innerHTML = '';
  }
});

// Pesquisa inicial para carregar algo
atualizarListaOMDb('romance');


