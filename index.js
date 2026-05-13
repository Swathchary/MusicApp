let img_music = document.getElementById('img_music');
let titleofthesong = document.getElementById('titleofthesong');
let moviename = document.getElementById('moviename');
let songby = document.getElementById('songby');

let btn_play = document.getElementById('btn_play');
let btn_next = document.getElementById('btn_next');
let btn_previous = document.getElementById('btn_previous');

let song_audio = document.getElementById('song_audio');

let isplaying = false;

let music_list = [

   {
      songname: "Ganesha",
      titlename: "Ganesha Songs",
      songby: "Ganeshaaa",
      image: "images/ganesha_saranam.png",
      music: "songs/Om ganapathy saranam ganapati.mp3"


   },

   {
      songname: "Vinayaka",
      titlename: "Vinayaka Songs",
      songby: "Vinayaka",
      image: "images/Suklambaharatharam.png",
      music: "songs/Suklambaratharam.mp3"
   }

];

let currentSong = 0;

// Load first song
loadSongs(currentSong);

// Events
btn_play.addEventListener('click', playsong);
btn_previous.addEventListener('click', prevBtn);
btn_next.addEventListener('click', nextvBtn);


function loadSongs(index) {

   img_music.src = music_list[index].image;

   titleofthesong.innerText = music_list[index].songname;

   moviename.innerText = music_list[index].titlename;

   songby.innerText = music_list[index].songby;

   song_audio.src = music_list[index].music;
}


function playsong() {

   if (isplaying) {

      song_audio.pause();

      btn_play.innerHTML = "Play";

      isplaying = false;

   } else {

      song_audio.play();

      btn_play.innerHTML = "Pause";

      isplaying = true;
   }
}



function prevBtn() {

   currentSong--;

   if (currentSong < 0) {
      currentSong = music_list.length - 1;
   }

   loadSongs(currentSong);

   song_audio.play();

   btn_play.innerHTML = "Pause";

   isplaying = true;
}



function nextvBtn() {

   currentSong++;

   if (currentSong >= music_list.length) {
      currentSong = 0;
   }

   loadSongs(currentSong);

   song_audio.play();

   btn_play.innerHTML = "Pause";

   isplaying = true;
}