// Shared small JavaScript features for the website.

// Open and close the menu on smaller screens.
function showMenu() {
    var menu = document.getElementById("mainMenu");
    menu.classList.toggle("show");
}

// Move the gallery slider left or right when an arrow is clicked.
function moveGallery(direction) {
    var gallery = document.getElementById("mountainGallery");
    gallery.scrollBy({ left: direction * 300, behavior: "smooth" });
}
