// === CORES DOS TIPOS ===
const getTypeColor = type => {
  const normal = '#F5F5F5';
  return {
    normal: '#FDFDFE',
    fire: '#FFDFDF',
    grass: '#DEFDE0',
    electric: '#FCF7DE',
    ice: '#DEF3FD',
    water: '#DEF3FD',
    rock: '#D5D5D4',
    fairy: '#FCEAFF',
    poison: '#D8B7F5',
    bug: '#F8D5A3',
    ghost: '#CAC0F7',
    dragon: '#97B3E6',
    psychic: '#EAEDA1',
    fighting: '#E6E0D4'
  }[type] || normal;
};

// === LISTA DE POKÉMONS ===
const pokedexList = document.querySelector('[data-js="pokemons-list"]');

// Função principal
async function fetchPokemons() {
  for (let i = 1; i <= 151; i++) {
    await loadPokemon(i);
  }
}

// Busca individual
async function loadPokemon(id) {
  const API = `https://pokeapi.co/api/v2/pokemon/${id}`;
  const response = await fetch(API);
  const pokemon = await response.json();

  // Dados principais
  const name = pokemon.name;
  const img = pokemon.sprites.other["official-artwork"].front_default;
  const type = pokemon.types[0].type.name;
  const color = getTypeColor(type);

  // Criação do card
  const li = document.createElement("li");
  li.classList.add("card");
  li.style.setProperty("--type-color", color);

  li.innerHTML = `
    <img class="card-image" src="${img}" alt="${name}">
    <h2 class="card-title">${name}</h2>
    <p class="card-subtitle">#${String(id).padStart(3, '0')} — Tipo: ${type}</p>
  `;

  pokedexList.appendChild(li);
}

// Inicia
fetchPokemons();
