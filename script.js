async function getpokemonData() {
    let pokemoninput = document.getElementById("pokemonInput").value;
    let pokemonurl = `https://pokeapi.co/api/v2/pokemon/${pokemoninput}/`;
    let response = await fetch(pokemonurl);
    let data = await response.json();
    document.getElementById("pokemonName").textContent = `Name: ${data.name}`;
    document.getElementById("pokemonTypes").textContent = `Type: ${data.types[0].type.name}`;
    document.getElementById("pokemonSprite").src = data.sprites.front_default;
    document.getElementById("height").textContent = `Height: ${data.height}`;
    document.getElementById("weight").textContent = `Weight: ${data.weight}`;
    document.getElementById("pokemonAbilities").textContent = `Ability: ${data.abilities[0].ability.name}`;
    document.getElementById("pokemonCard").style.display = "block";
}
document.getElementById("searchButton").addEventListener("click", getpokemonData);

