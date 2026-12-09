
const params = new URLSearchParams(window.location.search);

const albumId = params.get("id");

console.log(albumId);


const selectedAlbum = albums.find(album => album.id === albumId);

if (selectedAlbum) {

    document.getElementById("album-title").textContent =
        selectedAlbum.title;

    document.getElementById("album-category").textContent =
        selectedAlbum.category.toUpperCase();

    document.getElementById("album-description").textContent =
        selectedAlbum.description;

    document.title = selectedAlbum.title + " | VBK Visuals";

} else {

    document.getElementById("album-title").textContent =
        "Album not found";

}


function loadPhotos() {

    if (!selectedAlbum || !Array.isArray(selectedAlbum.photos)) {
        return;
    }

    const photoGrid = document.getElementById("photo-grid");

    selectedAlbum.photos.forEach(photo => {

        const img = document.createElement("img");

        img.src = photo;
        img.alt = selectedAlbum.title;
        img.loading = "lazy";

        img.classList.add("album-photo");

        photoGrid.appendChild(img);

    });

}

loadPhotos();
