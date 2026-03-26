document.getElementById("CreateSBtn").addEventListener("click", () => {
     document.getElementById("Contact").scrollIntoView({
        behavior: "smooth"
     });
});

document.getElementById("ViewBtn").addEventListener("click", () => {
   document.getElementById("Works").scrollIntoView({
      behavior: "smooth"
   });
});

document.getElementById("SendBtn").onclick = function(){
   alert("Sent Successfully!");
}

const pop = document.getElementById("POP");
const x = document.getElementById("exit");

x.onclick = function(){
   pop.classList.remove('show');
}

const RPLAYLIST = document.getElementById("rplaylist");

RPLAYLIST.onclick = function(){
   pop.classList.add('show');
}

// CHOOSE IMG 


const playlist = document.getElementById("playlist");
const homeplaylist = document.getElementById("home_playlist");
const imagee = document.getElementById("images_playlist");
const loading = document.getElementById("loading");
playlist.onclick = function(){
   imagee.src  = "playlist.png";
}

homeplaylist.onclick = function(){
   imagee.src = "home-playlist.png";
}
loading.onclick = function(){
   imagee.src = "loading-playlist.png";
}

document.getElementById("CloseBtn").onclick = function(){
   pop.classList.remove('show');
}