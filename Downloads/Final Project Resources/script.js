// const API_KEY = "9d83b0e1";
const moviesWrapper = document.querySelector(".movies");

console.log(moviesWrapper);

async function getMovies(searchTerm) {
const promise = await fetch(
    `https://www.omdbapi.com/?apikey=9d83b0e1&s=${searchTerm}`
);
const data = await promise.json();
console.log(data);
}



function onSearchChange(event) {
    const searchTerm = event.target.value;
    getMovies(searchTerm)
}

