
const albums = [
    {
        id: "animals-01",
        title: "Animals",
        category: "animals",
        cover: "images/Animals/5-IMG_9826.jpg",
        description: "Animals caught in a moment.",
        photos: [
            "images/Animals/1-DSC_0010.jpg",
            "images/Animals/2-DSC_0207.jpg"
        ]
    },
    {
        id: "cars-01",
        title: "Cars",
        category: "cars",
        cover: "images/Cars/1-IMG_8062.jpg",
        description: "Capturing automotive beauty.",
        photos: [
            "images/Cars/4-IMG_8317.jpg",
            "images/Cars/5-IMG_8723.jpg"
        ]
    }
];


function loadAlbums() {

    const albumGrid = document.getElementById("album-grid");
    
    if (!albumGrid) {
        return;
    }

    albumGrid.innerHTML = "";

    albums.forEach(album => {

        const card = document.createElement("a");

        card.classList.add("portfolio-card");

        card.dataset.category = album.category;

        card.href = `album.html?id=${album.id}`;

        card.innerHTML = `
            <img src="${album.cover}" alt="${album.title}">

            <div class="card-overlay">
                <h3>${album.title}</h3>
            </div>
        `;

        albumGrid.appendChild(card);

    });

}

loadAlbums();
