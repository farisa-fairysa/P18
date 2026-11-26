const tombol = document.getElementById("tombol");

// Pindahkan tombol ke posisi acak di dalam layar
function kabur() {
  const maxX = window.innerWidth - tombol.offsetWidth;
  const maxY = window.innerHeight - tombol.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  tombol.style.transform = "none";   // hapus translateX awal
  tombol.style.left = x + "px";
  tombol.style.top = y + "px";
}

// Event: saat kursor masuk ke tombol -> tombol kabur
tombol.addEventListener("mouseover", kabur);

// Untuk layar sentuh (HP)
tombol.addEventListener("touchstart", (e) => {
  e.preventDefault();
  kabur();
});