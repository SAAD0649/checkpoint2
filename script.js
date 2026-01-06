const API_KEY = 'ab9727aaadb489b26ba90712ebb6ae31';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';
const moviesContainer = document.getElementById('movies-container');
const searchInput = document.getElementById('search');

// Fetch movies by search
async function fetchMovies(query = 'Avengers') {
  const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&language=en-US&page=1`);
  const data = await res.json();
  displayMovies(data.results || []);
}

// Display movies in cards
function displayMovies(movies) {
  moviesContainer.innerHTML = '';
  movies.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <img src="${movie.poster_path ? IMG_URL + movie.poster_path : 'https://via.placeholder.com/200x300'}" alt="${movie.title}">
      <h3>${movie.title}</h3>
      <p>Release: ${movie.release_date || 'N/A'}</p>
      <p>Rating: ${movie.vote_average || 'N/A'}</p>
    `;
    moviesContainer.appendChild(card);
  });
}

// Initial load
fetchMovies();

// Search functionality
searchInput.addEventListener('keyup', () => {
  const query = searchInput.value;
  if (query.length > 2) fetchMovies(query);
});
