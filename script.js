// Logika Ganti Warna pada Menu Navbar untuk Menjadi Dinamis
// Membaca path
let currenPage = window.location.pathname;

      if (currenPage === "/Task/index.html") {
        document.getElementById("nav-title").innerText = "Content GIS - Dummy Data";
        document.getElementById("navDummy").classList.add("text-blue-800");  // Jika pathnya sama maka akan berwarna gelap
        document.getElementById("navFetch").classList.add("text-white"); // Jika pathnya berbeda maka akan berwarna putih
      } else if (currenPage === "/Task/fetch.html") {
        document.getElementById("nav-title").innerText = "Content GIS - API Data";
        document.getElementById("navDummy").classList.add("text-white"); // Jika pathnya berbeda maka akan berwarna putih
        document.getElementById("navFetch").classList.add("text-green-800"); // Jika pathnya sama maka akan berwarna gelap
      } 