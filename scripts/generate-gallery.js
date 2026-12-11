
const fs = require("node:fs");
const path = require("node:path");

const imagesFolder = path.join(__dirname, "../images");
const dataFolder = path.join(__dirname, "../data");

const allowedExtensions = [
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".avif"
];

fs.mkdirSync(dataFolder, { recursive: true });

const folders = fs.readdirSync(imagesFolder, {
    withFileTypes: true
});

folders.forEach(folder => {

    if (!folder.isDirectory()) {
        return;
    }

    const excludedFolders = [
    "Background_Logo",
    "About",
    "Services"
    ];

    if (excludedFolders.includes(folder.name)) {
        return;
    }

    const folderPath = path.join(
        imagesFolder,
        folder.name
    );

    const files = fs.readdirSync(folderPath, {
        withFileTypes: true
    });

    const photos = files
        .filter(file => {

            const extension = path.extname(
                file.name
            ).toLowerCase();

            return file.isFile() &&
                allowedExtensions.includes(extension);

        })
        .map(file => file.name);

    photos.sort((a, b) => {

        return a.localeCompare(b, undefined, {
            numeric: true,
            sensitivity: "base"
        });

    });

    const photoPaths = photos.map(photo => {

        return `images/${folder.name}/${photo}`;

    });

    const outputFile = path.join(
        dataFolder,
        `${folder.name.toLowerCase()}.json`
    );

    fs.writeFileSync(
        outputFile,
        JSON.stringify(photoPaths, null, 4)
    );

    console.log(
        `${folder.name}: ${photos.length} photos generated`
    );

});

console.log("All galleries generated successfully!");
