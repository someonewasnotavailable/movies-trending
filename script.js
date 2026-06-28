'use strict'

const moviesDiv = document.querySelector(`.movies`)
const animesDiv = document.querySelector(`.series`)

const token = `eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1YjhhYWQ0MzRjZmZmN2M0NDgzM2NjOWQyOGE1ZTIwYiIsIm5iZiI6MTc4MjQ5Mjg4Ni43NzEwMDAxLCJzdWIiOiI2YTNlYWVkNjQ5NThjNTk5Y2QxODBlNTkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.DUS6Y5XWJwcFuDVm_Sfw4y78jMjYJ2v_yRxxGpMN42k`
const apikey = `5b8aad434cfff7c44833cc9d28a5e20b`

const query = 'The matrix'

async function searchMovie(query) {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

      
      const imageUrl = `https://image.tmdb.org/t/p/w500${data.results[0].poster_path}`;
      
  } catch (error) {
    console.error("Failed to fetch movies:", error);
  }
}

searchMovie(query)

async function getPopularMovies() {
  try {
    const res = await fetch(
      "https://api.themoviedb.org/3/movie/popular",
      {
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();

    const imageUrlM = `https://image.tmdb.org/t/p/w500${data.results[0].poster_path}`;
    // console.log(imageUrlM);

    // console.log(data.results); // Array of popular movies
      moviesDiv.innerHTML = data.results.map(movieEach => `<div class="moviecard">
                <p>${movieEach.title}</p>
                <div class="movieimg">
                    <img src="https://image.tmdb.org/t/p/w500${movieEach.poster_path}" alt="mov">
                </div>
                <p>Rating ⭐${(movieEach.vote_average).toFixed(1)} from | ${movieEach.vote_count} movie ratings</p>
                <div class="modal">
                    <button class="modalClose" aria-label="Close modal">×</button>
                    <p>${movieEach.title}</p>
                    <p>${movieEach.overview}</p>
                </div>
            </div>`).join('');
      const movieCard = document.querySelectorAll(`.moviecard`)
      movieCard.forEach(movieCardea => {
          movieCardea.addEventListener('click', e => {
              if (e.target.parentElement.classList.contains('movies')) {
                  e.target.children[3].classList.add('show');
              }
              else if (e.target.parentElement.classList.contains('movieimg')) {
                  e.target.parentElement.parentElement.children[3].classList.add('show');
              }
              else if (e.target.parentElement.classList.contains('moviecard')) {
                e.target.parentElement.children[3].classList.add('show');
              }
        })
      })

      const modalBox = document.querySelectorAll(`.modal`)
      modalBox.forEach(modalBoxEa => {
          modalBoxEa.addEventListener('click', e => {
              if (e.target.classList.contains('modalClose')) {
                e.target.parentElement.classList.remove('show')
              }
        })
      });
      
      
      
  } catch (error) {
    console.error("Error fetching popular movies:", error);
  }
}

getPopularMovies()

async function getPopularAnime() {
  try {
    const res = await fetch(
      "https://api.themoviedb.org/3/discover/tv?with_genres=16&with_original_language=ja&sort_by=popularity.desc",
      {
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();

    const imageUrlA = `https://image.tmdb.org/t/p/w500${data.results[0].poster_path}`
    // console.log(imageUrlA);
    //   console.log(data.results);
      animesDiv.innerHTML = data.results.map(animeEach => `<div class="seriesCard">
                <p>${animeEach.name}</p>
                <div class="seriesimg">
                    <img src="https://image.tmdb.org/t/p/w500${animeEach.poster_path}" alt="anime">
                </div>
                <p>Rating ⭐ ${(animeEach.vote_average).toFixed(1)} from | ${animeEach.vote_count} series ratings</p>
                <div class="modalS">
                    <button class="modalClose" aria-label="Close modal">×</button>
                    <p>${animeEach.name}</p>
                    <p>${animeEach.overview}</p>
                </div>
            </div>`).join('');
      const animeCard = document.querySelectorAll(`.seriesCard`)
      animeCard.forEach(animeCardEa => {
          animeCardEa.addEventListener('click', e => {
            if (e.target.parentElement.classList.contains('series')) {
                e.target.children[3].classList.add('show')
              }
            else if (e.target.parentElement.classList.contains('seriesimg')) {
                e.target.parentElement.parentElement.children[3].classList.add('show')
              }
            else if (e.target.parentElement.classList.contains('seriesCard')){
                e.target.parentElement.children[3].classList.add('show')
            }
          })
          
        })
        const modalBoxS = document.querySelectorAll(`.modalS`)
        modalBoxS.forEach(modalBoxSEa => {
            modalBoxSEa.addEventListener('click', e => {
                if (e.target.classList.contains('modalClose')) {
                    e.target.parentElement.classList.remove('show')
                }
            })
        });
      

  } catch (error) {
    console.error("Error fetching anime:", error);
  }
}

getPopularAnime();