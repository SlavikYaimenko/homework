const fs = require("fs");
const path = require("path");
const filesDir = "./files";

const fileExtensions = [".txt", ".csv", ".json", ".xml"];

function isAcceptedExtension(file) {
    return fileExtensions.includes(path.extname(file));
}

function findNumbers(text) {
    const numbers = text.match(/\d+/g);
    return numbers ? numbers.map(Number) : [];
}

function printResult(numbers) {
    if (numbers.length === 0) {
        console.log('No numbers for calculating');

        return;
    }

    const sum = numbers.reduce((acc, curr) => acc + curr, 0);
    console.log(`The sum of the numbers in the files: ${sum}`);
}

// Read ./files with fs.readdir. Read each .txt, .csv, .json, and .xml file with
fs.readdir(filesDir, (err, files) => {
    if (err) {
        printResult([]);

        return;
    }

    const validFiles = files.filter(isAcceptedExtension);

    if (validFiles.length === 0) {
        printResult([]);

        return;
    }

    const numbers = [];
    let filesCount = 0;
    validFiles.forEach(file => {
        const filePath = path.join(filesDir, file);

        fs.readFile(filePath, "utf8", (err, data) => {
            if (!err) {
                numbers.push(...findNumbers(data));
            }

            filesCount++;
            if (filesCount === validFiles.length) {
                printResult(numbers);
            }
        });
    });
});