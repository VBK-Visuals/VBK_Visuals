const fs = require("node:fs");
const path = require("node:path");

const imagesFolder = path.join(__dirname, "../images/Animals");

const files = fs.readdirSync(imagesFolder);


const allowedExtensions = [
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".avif"
];

const photos = files.filter(file => {

    const extension = path.extname(file).toLowerCase();

    return allowedExtensions.includes(extension);

});

photos.sort((a, b) => {

    return a.localeCompare(b, undefined, {
        numeric: true,
        sensitivity: "base"
    });

});

console.log(photos);

const photoPaths = photos.map(photo => {

    return `images/Animals/${photo}`;

});

const outputFile = path.join(
    __dirname,
    "../data/animals.json"
);

fs.mkdirSync(path.dirname(outputFile), { recursive: true });

fs.writeFileSync(
    outputFile,
    JSON.stringify(photoPaths, null, 4)
);

console.log("Gallery generated successfully!");