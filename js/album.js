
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



async function loadPhotos() {

    if (!selectedAlbum) {
        return;
    }

    const photoGrid = document.getElementById("photo-grid");

    photoGrid.textContent = "Loading photos...";

    try {

        const folderName = selectedAlbum.folder
            .split("/")
            .filter(Boolean)
            .pop()
            .toLowerCase();

        const response = await fetch(
            `data/${folderName}.json`
        );

        if (!response.ok) {
            throw new Error("Could not load gallery");
        }

        const photos = await response.json();

        photoGrid.innerHTML = "";

        photos.forEach(photo => {

            const img = document.createElement("img");

            img.src = photo;
            img.alt = selectedAlbum.title;
            img.loading = "lazy";

            img.classList.add("album-photo");

            photoGrid.appendChild(img);

        });

        if (photos.length === 0) {
            photoGrid.textContent = "No photos available.";
        }

    } catch (error) {

        console.error(error);

        photoGrid.textContent =
            "Something went wrong while loading photos.";

    }

}

loadPhotos();

