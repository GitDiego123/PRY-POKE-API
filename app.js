const baseUrl = 'https://pokeapi.co/api/v2';
const container = document.querySelector('#pokemon-list');

async function loadTypes() {
  try {
  
  init();
  //obtiene los tipos
  const responseType = await fetch(`${baseUrl}/type`);
  if (!responseType.ok) throw new Error(responseType.status);

  const typeList = await responseType.json();
  const types = typeList.results.map(t => t.name);
  // console.log(types);

  //carga los tipos en la lista
  const select = document.querySelector('#type-filter');
  for (const type of types) {
    const option = document.createElement('option');
    option.value = type;
    option.textContent = type;
    select.appendChild(option);
}

//tipo seleccionado => pasar al filtro
select.addEventListener('change', () => {
  const selectedType = select.value;
  filterByType(selectedType);
});


} catch (error) {
  console.log(error.message);
}
}

// Función para crear la tarjeta de cada Pokémon con nombre + imagen
async function createCharacterCard(character) {
  const item = document.createElement('div');
  item.className = 'pokemon-card';

  // Hacemos fetch al detalle del Pokémon (contiene las imágenes)
  const response = await fetch(character.url);
  const data = await response.json();

  // Imagen
  const img = document.createElement('img');
  img.src = data.sprites.front_default;
  img.alt = character.name;

  // Nombre
  const name = document.createElement('p');
  name.textContent = character.name;

  // Insertar en la tarjeta
  item.appendChild(img);
  item.appendChild(name);

  return item;
}

async function filterByType(type) {

  // container.innerHTML = '<p>Loading...</p>';
  container.innerHTML = '';
  if(type === 'all'){
    init();
    return;
  }
  try {
     const responseFiltered = await fetch(`${baseUrl}/type/${type}`);
    if (!responseFiltered.ok) throw new Error(responseFiltered.status);

    const filteredList = await responseFiltered.json();

    for (const pokemon of filteredList.pokemon) {
    const pokemonCard = await createCharacterCard(pokemon.pokemon);
    container.appendChild(pokemonCard);
  } 
  } catch (error) {
    console.log(error.message);
  }


}

async function init() {

  try {
  const response = await fetch(`${baseUrl}/pokemon?limit=20&offset=0`);
  if (!response.ok) throw new Error(response.status);

  const charactersList = await response.json();
  // console.log(charactersList);
  const characters = charactersList.results;

  for (const character of characters) {
  const characterCard = await createCharacterCard(character);
  container.appendChild(characterCard);
  } 
  } catch (error) {
    console.log(error.message);
  }

}
loadTypes();


