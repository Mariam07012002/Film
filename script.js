let baseUrl = 'https://image.tmdb.org/t/p/w500'
let film = document.querySelector(".box_films");
let show = document.querySelector(".box_tv_shows");
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4MjViZjY1NDY4MDRiYmIyYjk5NzFiNTBiNmRiMmNmMyIsIm5iZiI6MTc1Mjg0NjUwNC4zOTY5OTk4LCJzdWIiOiI2ODdhNTBhODM2MjgyMjVkZjdkOTgyNGIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.i1Hn9a2bJA-Z6SIiJr6kdnug5YU_6eYrzWUolqSo8vQ'
  }
};

fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', options)
.then(res => res.json())
.then(res =>res.results)
.then(res => {
  res.forEach(element => {
    draw(element,film)
  });
})
.catch(err => console.error(err));

function draw(obj,el){
  let card = document.createElement('div');
  let img = document.createElement('img');
  let title = document.createElement('h3');
  let info = document.createElement("div");
  let button = document.createElement("button");
  let icon = document.createElement("i");

  card.classList.add('card');
  img.classList.add('img')
  title.classList.add('title')
  button.classList.add("info_button");
  icon.classList.add('fa-solid', 'fa-ticket');
  icon.style.color = '#FFD43B';
  title.textContent = obj.original_title || obj.name;
  img.src = baseUrl + obj.poster_path;
  button.textContent = "About"; 
  button.append(icon);
  info.append(img, title);
  card.append( info, button);
  el.append(card);

  button.addEventListener("click", () => {
    let type = obj.original_title ? 'movie' : 'tv'; 
    window.open(`dataList.html?id=${obj.id}&type=${type}`, "_blank");
  });
}


fetch('https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&page=1&sort_by=popularity.desc', options)
  .then(res => res.json())
  .then(res => res.results)
  .then(res => {
    res.forEach(element => {
      draw(element,show)
    });
  })
  .catch(err => console.error(err));


