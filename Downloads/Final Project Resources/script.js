// const API_KEY = "9d83b0e1";
const moviesWrapper = document.querySelector(".movies-grid");

// console.log(moviesWrapper);

async function getMovies(searchTerm) {
const promise = await fetch(
    `https://www.omdbapi.com/?apikey=9d83b0e1&s=${searchTerm}`
);
const data = await promise.json();
renderMovies(data.Search);
}



function onSearchChange(event) {
    const searchTerm = event.target.value;
    getMovies(searchTerm);
}

function renderMovies(movies) {
    console.log(movies);
    moviesWrapper.innerHTML = movies.map((movie) => {
      return `<div class="movie">
<img src="${movie.Poster}" alt="${movie.Title}">
 <h2>${movie.Title}</h2>
  <h4>${movie.Year}</h4> 
  <button>Learn More</button>
</div>`;
  }).join("");
}

