const container = document.querySelector('.details_container');
const urlData = new URLSearchParams(window.location.search);
const id = urlData.get('id');
const type = urlData.get('type');

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4MjViZjY1NDY4MDRiYmIyYjk5NzFiNTBiNmRiMmNmMyIsIm5iZiI6MTc1Mjg0NjUwNC4zOTY5OTk4LCJzdWIiOiI2ODdhNTBhODM2MjgyMjVkZjdkOTgyNGIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.i1Hn9a2bJA-Z6SIiJr6kdnug5YU_6eYrzWUolqSo8vQ'
  }
};

fetch(`https://api.themoviedb.org/3/${type}/${id}?language=en-US`, options)
  .then(res => res.json())
  .then(data => {
    console.log(data);
    
    container.innerHTML = "";
    const main = document.createElement("div");
    main.classList.add("main_box");

    // the handle
    const about_box = document.createElement("div");
    about_box.classList.add("about_box");

    // title
    const title = document.createElement('h1');
    title.classList.add("title");
    title.textContent = data.original_title || data.name;
    
    // img
    const img = document.createElement('img');
    img.classList.add("img")
    img.src = `https://image.tmdb.org/t/p/w500${data.poster_path}`;
    img.alt = data.original_title || data.name;

    // General overview
    const overview = document.createElement('h3');
    overview.classList.add("overview");
    overview.textContent = data.overview;

    //rating
    const rating = document.createElement('p');
    rating.classList.add("rating");
    const starIcon = document.createElement('i');
    starIcon.classList.add('fa-solid', 'fa-star');
    starIcon.style.color = '#FFD43B';
    starIcon.style.marginRight = '5px';
    const vote = document.createElement('span');
    vote.textContent = data.vote_average;

    //release 
    const release = document.createElement('p');
    release.classList.add("release");
    const dataIcon = document.createElement('i');
    dataIcon.classList.add("fa-solid", "fa-calendar-days");
    dataIcon.style.color = "#FFD43B";
    dataIcon.style.marginRight = '5px';
    const dateText = document.createElement('span');
    dateText.textContent = data.release_date || data.first_air_date;

    //genr
    const genr = document.createElement('p');
    genr.classList.add("genr");
    const genreIcon = document.createElement('i');
    genreIcon.classList.add('fa-solid', 'fa-film');
    genreIcon.style.color = '#FFD43B';
    genreIcon.style.marginRight = '5px';
    const genreList = data.genres.map(genre => genre.name).join(', ');
    const genreText = document.createElement('span');
    genreText.textContent = genreList;

    // movie trailer
    

    genr.append(genreIcon, genreText);
    release.append(dataIcon, dateText);
    rating.append(starIcon, vote);
    about_box.append( title,release,rating,genr,overview);
    main.append(img,about_box);
    container.append(main);
  })
  .catch(err => console.error(err));
