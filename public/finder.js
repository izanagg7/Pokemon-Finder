let currentPokemon = null;
let statsChart = null;

// Search form
document.getElementById('search-form')
    .addEventListener('submit', function(event) {
        event.preventDefault();
        searchPokemon();
    });

// Save button
document.getElementById('save-button')
    .addEventListener('click', saveFavorite);


// FETCH CALL 1: Search for a Pokemon
async function searchPokemon() {

    const input = document.getElementById('pokemon-input')
        .value.trim().toLowerCase();

    if (!input) {
        return;
    }

    try {
        const response = await fetch(
            `/api/pokemon/${encodeURIComponent(input)}`
        );

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message);
        }

        const pokemon = await response.json();

        currentPokemon = pokemon;

        displayPokemon(pokemon);

    } catch (error) {
        Swal.fire({
            icon: 'error',
            title: 'Search Failed',
            text: error.message
        });
    }
}


// Display Pokemon information
function displayPokemon(pokemon) {

    document.getElementById('pokemon-result').hidden = false;

    document.getElementById('pokemon-name').textContent =
        pokemon.name;

    document.getElementById('pokemon-number').textContent =
        `Pokedex #${pokemon.id}`;

    document.getElementById('pokemon-image').src =
        pokemon.sprites.other['official-artwork'].front_default
        || pokemon.sprites.front_default;

    document.getElementById('pokemon-image').alt =
        pokemon.name;

    document.getElementById('pokemon-type').textContent =
        'Type: ' + pokemon.types
            .map(item => item.type.name)
            .join(', ');

    document.getElementById('pokemon-abilities').textContent =
        'Abilities: ' + pokemon.abilities
            .map(item => item.ability.name)
            .join(', ');

    createChart(pokemon);
}


// Chart.js: Display base statistics
function createChart(pokemon) {

    const labels = pokemon.stats.map(
        item => item.stat.name
    );

    const values = pokemon.stats.map(
        item => item.base_stat
    );

    if (statsChart) {
        statsChart.destroy();
    }

    statsChart = new Chart(
        document.getElementById('stats-chart'),
        {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Base Statistics',
                    data: values,
                    backgroundColor: [
                        '#ef5350',
                        '#ff9800',
                        '#ffca28',
                        '#42a5f5',
                        '#66bb6a',
                        '#ab47bc'
                    ],
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                indexAxis: 'y',
                scales: {
                    x: {
                        beginAtZero: true
                    }
                }
            }
        }
    );
}


// FETCH CALL 2: Retrieve favorites from Supabase
async function loadFavorites() {

    const container = document.getElementById('favorites-list');

    try {
        const response = await fetch('/api/favorites');

        if (!response.ok) {
            throw new Error('Unable to load favorites');
        }

        const favorites = await response.json();

        container.replaceChildren();

        if (favorites.length === 0) {
            container.textContent = 'No favorites saved yet.';
            return;
        }

        favorites.forEach(favorite => {

            const card = document.createElement('div');
            card.className = 'favorite-card';

            const image = document.createElement('img');
            image.src = favorite.image_url;
            image.alt = favorite.name;

            const name = document.createElement('h3');
            name.textContent = favorite.name;

            const number = document.createElement('p');
            number.textContent = `#${favorite.pokemon_id}`;

            const button = document.createElement('button');
            button.className = 'remove-button';
            button.textContent = 'Remove';

            button.addEventListener('click', function() {
                removeFavorite(favorite.id);
            });

            card.append(image, name, number, button);
            container.appendChild(card);
        });

    } catch (error) {
        container.textContent = error.message;
    }
}


// FETCH CALL 3: Save a Pokemon to Supabase
async function saveFavorite() {

    if (!currentPokemon) {
        return;
    }

    const favorite = {
        pokemon_id: currentPokemon.id,
        name: currentPokemon.name,
        image_url:
            currentPokemon.sprites.other['official-artwork'].front_default
            || currentPokemon.sprites.front_default
    };

    try {
        const response = await fetch('/api/favorites', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(favorite)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message);
        }

        Swal.fire({
            icon: 'success',
            title: 'Pokemon Saved!',
            text: 'Added to your shared favorites.'
        });

        loadFavorites();

    } catch (error) {
        Swal.fire({
            icon: 'warning',
            title: 'Unable to Save',
            text: error.message
        });
    }
}


// FETCH CALL 4: Remove a favorite
async function removeFavorite(id) {

    const result = await Swal.fire({
        title: 'Remove Pokemon?',
        text: 'This will remove it from the shared collection.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, remove it',
        confirmButtonColor: '#c62828'
    });

    if (!result.isConfirmed) {
        return;
    }

    try {
        const response = await fetch(`/api/favorites/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Unable to remove Pokemon');
        }

        Swal.fire({
            icon: 'success',
            title: 'Pokemon Removed'
        });

        loadFavorites();

    } catch (error) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: error.message
        });
    }
}


// Load favorites when the page opens
loadFavorites();





