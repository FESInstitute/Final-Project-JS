// const API_KEY = "9d83b0e1";
const moviesWrapper = document.querySelector(".movies-grid");
const nameWrapper = document.querySelector(".resultsInfo");
let currentSearchTerm = [];

const startHtml = `<div class="movie-card">
<h2 class="img__text">Start your search inside our library!</h2>
</div>`;

const loadingHtml = `<div class="movie-card">
<img class="initial-img" src="https://media.tenor.com/On7kvXhzml4AAAAj/loading-gif.gif" alt="loading">
<h2 class="img__text">Loading...</h2>
</div>`;

const errorHtml = `<div class="movie-card">
<img class="error__img" src="assets/error.png" alt="error">
<h2 class="error__text">Oops! Something went wrong. Please try again later.</h2>
</div>`;


async function getMovies(searchTerm) {
    nameWrapper.innerHTML = `<span>Showing: </span>${searchTerm}`;
    moviesWrapper.innerHTML = loadingHtml;


try {
   const promise = await fetch(
    `https://www.omdbapi.com/?apikey=9d83b0e1&s=${searchTerm}`
);
    const data = await promise.json();
    currentSearchTerm = data.Search.slice(0, 6);
    renderMovies(currentSearchTerm);
} catch (error) {
    moviesWrapper.innerHTML = errorHtml;

}
}


function onSearchChange(event) {
    const searchTerm = event.target.value;
    getMovies(searchTerm);
}

function renderMovies(movies) {
    console.log(movies);
    moviesWrapper.innerHTML = movies.map((movie) => {
   return `<div class="movie-card">
  <img class="movie-card__img" src="${movie.Poster}" alt="${movie.Title}">
  <h2 class="movie-card__title">${movie.Title}</h2>
  <p class="movie-card__year">${movie.Year}</p>
  <button>Learn More</button>
</div>`;
  }).join("");
}

function sortMovies(event) {
const sortBy = event.target.value;
const sorted = [...currentSearchTerm];

if (sortBy === "a-z") {
    sorted.sort((a, b) => a.Title.localeCompare(b.Title));
} else if (sortBy === "z-a") {
    sorted.sort((a, b) => b.Title.localeCompare(a.Title));
} else if (sortBy === "newest") {
    sorted.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
} else if (sortBy === "oldest") {
    sorted.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
}

renderMovies(sorted);
}