const API_KEY = "d1bc7dedf3dc20a54b5ad676634b7315"
const BASE_URL = "https://api.themoviedb.org/3"
const IMG_URL = "https://image.tmdb.org/t/p/w500"
const moviesContainer = document.getElementById("movies-container")
const searchInput = document.getElementById("searchInput")
const searchBtn = document.getElementById("searchBtn")

async function getPopularMovies() {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=ru-RU`,
    )
    const data = await response.json()
    displayMovies(data.results)
  } catch (error) {
    console.error("Ошибка:", error)
  }
}

function displayMovies(movies) {
  moviesContainer.innerHTML = ""

  movies.forEach((movie) => {
    const { title, poster_path, vote_average } = movie

    const movieCard = document.createElement("div")
    movieCard.className = "movie-card"

    movieCard.innerHTML = `
      <img src="${IMG_URL}${poster_path}" alt="${title}">
      <div class="movie-info">
        <div class="movie-title">${title}</div>
        <div class="movie-rating">⭐ ${vote_average.toFixed(1)}</div>
      </div>
    `

    moviesContainer.appendChild(movieCard)
  })
}

async function searchMovies(query) {
  try {
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&language=ru-RU&query=${query}`,
    )
    const data = await response.json()
    displayMovies(data.results)
  } catch (error) {
    console.error("Ошибка:", error)
  }
}

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim()
  if (query) {
    searchMovies(query)
  } else {
    getPopularMovies()
  }
})

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click()
  }
})

getPopularMovies()
